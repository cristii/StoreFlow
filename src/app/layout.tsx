import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StoreFlow - AI Shopify Store Builder",
  description:
    "StoreFlow is an AI workflow workspace for building Shopify stores: catalogs, pages, themes, SEO, QA, and safe publishing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#eef2fc]">
      <body>{children}</body>
    </html>
  );
}
