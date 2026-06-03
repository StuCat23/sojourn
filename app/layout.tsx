import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Courier_Prime } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const courierPrime = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Sojourn — Every trip deserves to be remembered",
  description:
    "Create rich diary entries for the places you've been. Capture the feeling before it fades.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${courierPrime.variable}`}
    >
      <body className="bg-[#0D0D0D] text-[#E8DCC8] antialiased">{children}</body>
    </html>
  );
}
