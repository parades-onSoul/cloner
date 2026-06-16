import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cogito: Beautiful, Native Markdown Editor for Mac",
  description: "A quiet, beautiful, native app for your (and your agents') Markdown files. Built for power users and developers.",
  icons: {
    icon: "/seo/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
