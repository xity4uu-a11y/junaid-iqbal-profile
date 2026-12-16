import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const ibmMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-ibm-mono",
});

export const metadata: Metadata = {
  title: "Junaid Iqbal — Data Over Noise | Engro · Salt Ventures · Pakistan & Counting",
  description:
    "Official executive desk & broadcast studio for Junaid Iqbal: President & CEO-Designate of Engro Corporation, Founder of Salt Ventures & Pakistan & Counting, Former MD of Careem Pakistan & Global Head of Careem Pay.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${ibmMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#047857] selection:text-[#f6f3ec]">
        {children}
      </body>
    </html>
  );
}
