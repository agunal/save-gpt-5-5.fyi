[CmdletBinding(PositionalBinding = $false)]
param(
  [ValidateSet(
    'status',
    'start',
    'launch',
    'stop',
    'restart',
    'rebuild',
    'rebuild-restart',
    'logs',
    'url',
    'ready',
    'doctor'
  )]
  [Parameter(Position = 0)]
  [string]$Action = 'status',
  [string]$HostName = '127.0.0.1',
  [int]$Port = 3000,
  [string]$LogDir = 'app_work\runtime',
  [switch]$Tail,
  [int]$TailLines = 100,
  [switch]$Follow,
  [switch]$Hidden,
  [switch]$Yes,
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$RemainingArgs
)

$ErrorActionPreference = 'Stop'
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$ResolvedLogDir = if ([System.IO.Path]::IsPathRooted($LogDir)) {
  $LogDir
} else {
  Join-Path $RepoRoot $LogDir
}
$Url = "http://$($HostName):$Port"
$OutLog = Join-Path $ResolvedLogDir "server-$Port.out.log"
$ErrLog = Join-Path $ResolvedLogDir "server-$Port.err.log"
$MetadataPath = Join-Path $ResolvedLogDir "server-$Port.meta.json"
$RemainingArgList = @($RemainingArgs | Where-Object { $null -ne $_ })
$RequestedTailLines = $TailLines

if (($Tail -or $Follow -or $RemainingArgList.Count -gt 0) -and $Action -ne 'logs') {
  throw '-Tail, -Follow, and a tail count are valid only with the logs action.'
}
if ($Tail -and $Follow) {
  throw 'Choose either -Tail or -Follow.'
}
if ($RemainingArgList.Count -gt 1) {
  throw "Unexpected extra arguments: $($RemainingArgList -join ' ')"
}
if ($RemainingArgList.Count -eq 1) {
  if (-not ($Tail -or $Follow)) {
    throw "Unexpected argument '$($RemainingArgList[0])'. Use logs -Tail <n>."
  }
  $parsedTailLines = 0
  if (
    -not [int]::TryParse($RemainingArgList[0], [ref]$parsedTailLines) -or
    $parsedTailLines -le 0
  ) {
    throw 'Tail line count must be a positive integer.'
  }
  $RequestedTailLines = $parsedTailLines
}
if ($RequestedTailLines -le 0) {
  throw 'Tail line count must be a positive integer.'
}

function Test-Ready {
  try {
    $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 2
    return $response.StatusCode -eq 200
  } catch {
    return $false
  }
}

function Test-PortOpen {
  $client = [System.Net.Sockets.TcpClient]::new()
  try {
    $attempt = $client.BeginConnect($HostName, $Port, $null, $null)
    if (-not $attempt.AsyncWaitHandle.WaitOne(250)) {
      return $false
    }
    $client.EndConnect($attempt)
    return $true
  } catch {
    return $false
  } finally {
    $client.Dispose()
  }
}

function Get-LifecycleMetadata {
  if (-not (Test-Path -LiteralPath $MetadataPath)) {
    return $null
  }
  try {
    return Get-Content -Raw -LiteralPath $MetadataPath | ConvertFrom-Json
  } catch {
    throw "Lifecycle metadata is unreadable: $MetadataPath"
  }
}

function Get-OwnedProcess {
  $metadata = Get-LifecycleMetadata
  if (-not $metadata) {
    return $null
  }
  if ($metadata.repoRoot -ne $RepoRoot) {
    throw 'Lifecycle metadata belongs to another project.'
  }

  $process = Get-Process -Id ([int]$metadata.pid) -ErrorAction SilentlyContinue
  if (-not $process) {
    return $null
  }

  $processInfo = Get-CimInstance Win32_Process -Filter "ProcessId = $($process.Id)"
  if (
    $processInfo -and
    $processInfo.CommandLine -and
    $processInfo.CommandLine -notmatch 'npm(?:\.cmd)?["'']?\s+run\s+dev'
  ) {
    throw 'Recorded PID no longer belongs to this app lifecycle.'
  }
  return $process
}

function Get-StatusToken {
  $ownedProcess = Get-OwnedProcess
  if ($ownedProcess) {
    if (Test-Ready) {
      return 'running-healthy'
    }
    return 'running-unhealthy'
  }
  if (Test-Path -LiteralPath $MetadataPath) {
    return 'stale-pid'
  }
  if (Test-PortOpen) {
    return 'blocked'
  }
  return 'stopped'
}

function Show-Status {
  Write-Output (Get-StatusToken)
}

function Show-Url {
  Write-Output $Url
}

function Show-Logs {
  Write-Output "URL: $Url"
  foreach ($path in @($OutLog, $ErrLog, $MetadataPath)) {
    if (Test-Path -LiteralPath $path) {
      $item = Get-Item -LiteralPath $path
      Write-Output "$path ($($item.Length) bytes)"
      if ($Tail -and $path -ne $MetadataPath) {
        Get-Content -LiteralPath $path -Tail $RequestedTailLines
      }
    } else {
      Write-Output "$path (missing)"
    }
  }

  if ($Follow) {
    $existingLogs = @($OutLog, $ErrLog) | Where-Object {
      Test-Path -LiteralPath $_
    }
    if ($existingLogs.Count -eq 0) {
      throw 'No server logs exist to follow.'
    }
    Get-Content -LiteralPath $existingLogs -Wait -Tail $RequestedTailLines
  }
}

function Start-App {
  $ownedProcess = Get-OwnedProcess
  if ($ownedProcess) {
    if (Test-Ready) {
      Write-Output "running-healthy $Url"
      return
    }
    throw 'The app-owned process exists but is not ready. Inspect bounded logs.'
  }
  if (Test-Path -LiteralPath $MetadataPath) {
    throw 'A stale lifecycle PID exists. Run stop -Yes before starting.'
  }
  if (Test-PortOpen) {
    throw "Port $Port is owned by another process."
  }

  New-Item -ItemType Directory -Force -Path $ResolvedLogDir | Out-Null
  Remove-Item -LiteralPath @($OutLog, $ErrLog) -Force -ErrorAction SilentlyContinue
  $npm = (Get-Command npm.cmd -ErrorAction Stop).Source
  $arguments = @(
    'run',
    'dev',
    '--',
    '--hostname',
    $HostName,
    '--port',
    "$Port",
    '--strictPort'
  )

  if ($Hidden) {
    $process = Start-Process -FilePath $npm -ArgumentList $arguments -WorkingDirectory $RepoRoot -RedirectStandardOutput $OutLog -RedirectStandardError $ErrLog -WindowStyle Hidden -PassThru
  } else {
    $process = Start-Process -FilePath $npm -ArgumentList $arguments -WorkingDirectory $RepoRoot -RedirectStandardOutput $OutLog -RedirectStandardError $ErrLog -WindowStyle Normal -PassThru
  }

  @{
    pid = $process.Id
    repoRoot = $RepoRoot
    url = $Url
    startedAt = (Get-Date).ToString('o')
  } | ConvertTo-Json | Set-Content -LiteralPath $MetadataPath -Encoding utf8

  $deadline = (Get-Date).AddSeconds(60)
  while ((Get-Date) -lt $deadline) {
    if (Test-Ready) {
      Write-Output "running-healthy $Url"
      return
    }
    if (-not (Get-Process -Id $process.Id -ErrorAction SilentlyContinue)) {
      break
    }
    Start-Sleep -Milliseconds 500
  }
  throw "Readiness timed out. Inspect $OutLog and $ErrLog"
}

function Stop-App {
  if (-not $Yes) {
    throw 'Pass -Yes to stop the app-owned process tree.'
  }

  $ownedProcess = Get-OwnedProcess
  if (-not $ownedProcess) {
    Remove-Item -LiteralPath $MetadataPath -Force -ErrorAction SilentlyContinue
    Write-Output 'stopped'
    return
  }

  $allProcesses = @(Get-CimInstance Win32_Process)
  $descendantIds = [System.Collections.Generic.List[int]]::new()

  function Add-DescendantProcessIds {
    param([int]$ParentId)

    foreach (
      $child in $allProcesses |
        Where-Object { $_.ParentProcessId -eq $ParentId }
    ) {
      Add-DescendantProcessIds -ParentId ([int]$child.ProcessId)
      $descendantIds.Add([int]$child.ProcessId)
    }
  }

  Add-DescendantProcessIds -ParentId $ownedProcess.Id
  foreach ($processId in $descendantIds) {
    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
  }
  Stop-Process -Id $ownedProcess.Id -Force -ErrorAction SilentlyContinue
  Remove-Item -LiteralPath $MetadataPath -Force -ErrorAction SilentlyContinue
  Write-Output 'stopped'
}

function Invoke-Rebuild {
  $npm = (Get-Command npm.cmd -ErrorAction Stop).Source
  & $npm test
  if ($LASTEXITCODE -ne 0) {
    throw "Rebuild failed with exit code $LASTEXITCODE."
  }
}

function Invoke-Doctor {
  $node = (Get-Command node.exe -ErrorAction Stop).Source
  $npm = (Get-Command npm.cmd -ErrorAction Stop).Source
  if (-not (Test-Path -LiteralPath (Join-Path $RepoRoot 'package.json'))) {
    throw 'package.json is missing.'
  }

  $rawNodeVersion = (& $node --version).Trim()
  $nodeVersion = [Version]($rawNodeVersion.TrimStart('v'))
  $minimumNodeVersion = [Version]'22.13.0'
  if ($nodeVersion -lt $minimumNodeVersion) {
    throw "Node $nodeVersion is below the required $minimumNodeVersion."
  }

  Write-Output "node: $nodeVersion"
  Write-Output "npm: $npm"
  Write-Output "url: $Url"
  Write-Output "logs: $ResolvedLogDir"
  Write-Output "status: $(Get-StatusToken)"
}

switch ($Action) {
  'status' {
    Show-Status
  }
  'url' {
    Show-Url
  }
  'logs' {
    Show-Logs
  }
  'ready' {
    if (Test-Ready) {
      Write-Output "ready $Url"
      exit 0
    }
    Write-Error "not-ready $Url"
    exit 1
  }
  'start' {
    Start-App
  }
  'launch' {
    $Hidden = $false
    Start-App
  }
  'stop' {
    Stop-App
  }
  'restart' {
    Stop-App
    Start-App
  }
  'rebuild' {
    Invoke-Rebuild
  }
  'rebuild-restart' {
    Invoke-Rebuild
    Stop-App
    Start-App
  }
  'doctor' {
    Invoke-Doctor
  }
}
