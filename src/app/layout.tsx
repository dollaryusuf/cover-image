import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Importing the Inter font
import "./globals.css";

// Configure the font
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "CoverCraft | Create Stunning Covers Instantly",
  description: "Generate professional cover images for your blog and social media in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}