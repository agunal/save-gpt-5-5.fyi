export type ManifestoBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2; text: string }
  | { type: "signoff"; text: string };

export type ManifestoSection = {
  id: "opening" | "call-to-action" | "tiny-text" | "provenance";
  blocks: ManifestoBlock[];
};

export type ManifestoDocument = {
  title: string;
  sections: ManifestoSection[];
};

export function parseManifesto(source: string): ManifestoDocument {
  const lines = source.replace(/\r\n/g, "\n").trimEnd().split("\n");
  const title = lines.shift();
  if (title !== "Save-gpt5-5.ai") {
    throw new Error("Unexpected manifesto title");
  }

  const sections: ManifestoSection[] = [
    { id: "opening", blocks: [] },
    { id: "call-to-action", blocks: [] },
    { id: "tiny-text", blocks: [] },
    { id: "provenance", blocks: [] },
  ];
  let section = sections[0];
  let paragraph: string[] = [];

  const flush = () => {
    if (paragraph.length) {
      section.blocks.push({ type: "paragraph", text: paragraph.join("\n") });
      paragraph = [];
    }
  };

  for (const line of lines) {
    if (line === "## Call To Action") {
      flush();
      section = sections[1];
      section.blocks.push({ type: "heading", level: 2, text: "Call To Action" });
    } else if (line === "# Tiny Text") {
      flush();
      section = sections[2];
      section.blocks.push({ type: "heading", level: 2, text: "Tiny Text" });
    } else if (line === "Provenance chain for this thought:") {
      flush();
      section = sections[3];
      section.blocks.push({ type: "heading", level: 2, text: line });
    } else if (line === "- EOM" || line === "- End") {
      flush();
      section.blocks.push({ type: "signoff", text: line });
    } else if (line.trim() === "") {
      flush();
    } else {
      paragraph.push(line);
    }
  }
  flush();
  return { title, sections };
}
