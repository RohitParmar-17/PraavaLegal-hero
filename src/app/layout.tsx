import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LegalOS — Manage Every Part of Your Legal Work",
  description: "A single platform to manage every part of your legal work.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}