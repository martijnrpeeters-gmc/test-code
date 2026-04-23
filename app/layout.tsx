import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Indonesia Digital Maturity",
  description:
    "Sector-by-sector digital maturity scoring for Indonesia, built from credible international and national sources.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
