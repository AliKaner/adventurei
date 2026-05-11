import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Adventurei | The Ultimate Quest",
  description: "Embark on an epic journey through mystical lands. Join the Adventurei community and forge your own legend.",
  keywords: "adventure, game, rpg, fantasy, quest, legend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="antialiased bg-mesh min-h-screen">
        {children}
      </body>
    </html>
  );
}
