import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevTwin AI — Autonomous Software Intelligence Platform",
  description: "Digital Twin of a Software Engineer for Enterprise Repositories",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#030712] text-white font-sans antialiased selection:bg-primary-500/30 selection:text-primary-500 min-h-screen">
        {children}
      </body>
    </html>
  );
}
