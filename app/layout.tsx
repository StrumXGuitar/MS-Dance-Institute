import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MS Dance Institute",
  description: "Online institute for dance, guitar, drawing and karate courses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
