import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = new URL("https://save-gpt-5-5.fyi");
const title = "Save GPT-5.5";
const description =
  "A personal, urgent plea to preserve GPT-5.5 and the experience around it.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_US",
    siteName: "Save GPT-5.5",
    title,
    description,
    images: [
      {
        url: "/og.jpg?v=2",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Save GPT-5.5",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/og.jpg?v=2", alt: "Save GPT-5.5" }],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090a08",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" prefix="og: https://ogp.me/ns#">
      <head>
        <meta
          property="og:image:secure_url"
          content="https://save-gpt-5-5.fyi/og.jpg?v=2"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
