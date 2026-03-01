import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meniu Digital",
  description: "Meniu digital rapid, optimizat pentru telefon (QR).",
  metadataBase: new URL("http://localhost:3000"),
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
