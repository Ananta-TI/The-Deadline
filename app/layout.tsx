import type { Metadata } from "next";
import { Chakra_Petch, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Deadline — Nexus Team",
  description:
    "Horor akademi tentang lima jam terakhir sebelum pagi. Perbaiki Foundation yang retak, atau jadi makan malam monster yang menghitung mundur bersamamu.",
  openGraph: {
    title: "The Deadline — Nexus Team",
    description:
      "Lima jam. Satu Foundation yang retak. Monster yang ikut menghitung mundur.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${chakra.variable} ${hanken.variable} h-full`}
    >
      <body className="min-h-full bg-night font-sans text-chalk antialiased">
        {children}
      </body>
    </html>
  );
}
