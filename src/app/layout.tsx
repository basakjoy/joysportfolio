import type { Metadata } from "next";
import { Anton, Work_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JOY KRISHNA BASAK - Full Stack Web Developer & Digital Architect",
  description:
    "Portfolio of Joy Krishna Basak - Full Stack Web Developer specializing in high-performance digital experiences, WebGL, architectural systems, and brutalist luxury design.",
  icons: {
    icon: "../logojb.png",
    shortcut: "../logojb.png",
    apple: "../logojb.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${workSans.variable} dark`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-[#131313] text-[#e2e2e2] font-sans selection:bg-[#e8c245] selection:text-[#131313] min-h-screen antialiased grid-bg relative">
        <div className="vertical-line line-left hidden md:block"></div>
        <div className="vertical-line line-right hidden md:block"></div>
        {children}
      </body>
    </html>
  );
}
