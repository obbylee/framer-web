import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Creative Developer & Designer",
  description:
    "Showcasing projects and skills in web development and UI/UX design. Built with Next.js and modern technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased relative`}>
        {children}
      </body>
    </html>
  );
}
