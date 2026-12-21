import type { Metadata, Viewport } from "next";
import "@fontsource/caveat/400.css";
import "@fontsource/caveat/600.css";
import "@fontsource/permanent-marker/400.css";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/inter";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: "Jai Vishnu — AI/ML Engineer",
  description:
    "B. Jai Vishnu Vardhan Rao — AI/ML engineer building LLM agents, vision pipelines and full-stack apps. Explore my work as an interactive pin board.",
  openGraph: {
    title: "Jai Vishnu — AI/ML Engineer",
    description: "An interactive pin board of my projects, experience and open-source work.",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1, themeColor: "#6d0e29" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
