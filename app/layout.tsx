import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import type { ReactNode } from "react";

const headingFont = Sora({
  subsets: ["latin"],
  variable: "--font-heading"
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | ${siteConfig.headline}`,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.siteUrl || "https://example.com"),
  openGraph: {
    title: `${siteConfig.brandName} | ${siteConfig.headline}`,
    description: siteConfig.description,
    url: siteConfig.siteUrl || "https://example.com",
    siteName: siteConfig.brandName,
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} bg-bg text-text antialiased`}>
        <div className="grain min-h-screen">{children}</div>
      </body>
    </html>
  );
}
