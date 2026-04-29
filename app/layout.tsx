import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kasak Chauhan Portfolio",
  description: "UGC Creator Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}