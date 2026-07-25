import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashborn",
  description: "Bir kül dünyası — izometrik MMORPG",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Spectral:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-cinzel: 'Cinzel', serif;
            --font-spectral: 'Spectral', serif;
            --font-jbmono: 'JetBrains Mono', monospace;
          }
        `}</style>
      </head>
      <body className="font-body">{children}</body>
    </html>
  );
}
