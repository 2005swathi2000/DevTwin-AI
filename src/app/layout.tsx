import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevTwin AI — Autonomous Software Intelligence Platform",
  description: "AI That Understands Your Codebase Like a Senior Engineer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#09090B] text-[#F8FAFC] font-sans antialiased selection:bg-[#7C5CFC]/30 selection:text-[#7C5CFC] min-h-screen">
        {children}
      </body>
    </html>
  );
}
