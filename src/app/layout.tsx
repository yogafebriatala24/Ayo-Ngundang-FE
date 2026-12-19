import type { Metadata } from "next";
import {
  Alice,
  Cinzel,
  Elsie_Swash_Caps,
  Philosopher,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const elsie = Elsie_Swash_Caps({
  variable: "--font-display-jawa",
  weight: ["400", "900"],
  subsets: ["latin"],
});

const philosopher = Philosopher({
  variable: "--font-display-sunda",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-display-bali",
  weight: ["500", "700"],
  subsets: ["latin"],
});

const alice = Alice({
  variable: "--font-serif-body",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayo Ngundang — Undangan Digital Adat Sunda, Jawa & Bali",
  description:
    "Website undangan pernikahan digital dengan tema adat Sunda (Sundanese Emerald), Jawa (Javanese Crimson), dan Bali (Balinese Agung).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${elsie.variable} ${philosopher.variable} ${cinzel.variable} ${alice.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#061D17] text-stone-100 font-sans">
        {children}
      </body>
    </html>
  );
}
