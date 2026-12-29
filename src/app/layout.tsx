import "./globals.css";
import Navbar from "../components/Navbar";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import type { Metadata } from "next";
import { baseUrl } from "../lib/site";

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist",
    display: "swap",
});

const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-geist-mono",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(baseUrl),
};

export default function RootLayout({children,}: {children: React.ReactNode;}) 
{
  return (
    <html lang="fr" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <header id="haut"><Navbar/></header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="container">
            <Link href="/">CodeBlueprint</Link>
            <a href="#haut">Retour en haut ↑</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
