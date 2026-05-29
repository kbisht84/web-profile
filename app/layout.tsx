import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kanak Bisht — Software Engineer",
  description:
    "Full-stack software engineer building mobile apps, AI agents, and web applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
