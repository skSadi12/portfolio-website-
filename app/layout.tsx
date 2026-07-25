import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Optimized3DScene } from "@/components/Optimized3DScene";
import { CardEffects } from "@/components/CardEffects";
import "./globals.css";
import "./card-animations.css";

export const metadata: Metadata = {
  title: "Sheikh Salman Sadi | FrontendDeveloper",
 description:
      "Working on scalable web applications, business dashboards, backend APIs, deployment, and production support.",
  metadataBase: new URL("https://devshahisrail.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Optimized3DScene />
        <CardEffects />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
