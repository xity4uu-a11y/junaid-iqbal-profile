import type { Metadata } from "next";
import { IBM_Plex_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const ibmMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-mono",
});

export const metadata: Metadata = {
  title: "Junaid Iqbal — Executive Monograph & Official Hub",
  description:
    "Official executive monograph of Junaid Iqbal: President & CEO-Designate of Engro Corporation, Founder of Salt Ventures & Pakistan & Counting, Former MD of Careem Pakistan and Global Head of Careem Pay.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#14532d] selection:text-[#faf7f2]">
        {children}
      </body>
    </html>
  );
}
