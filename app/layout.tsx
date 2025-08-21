import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import localfont from "next/font/local";
import "./globals.css";
import path from "path";

// const kanit = Kanit({
//   subsets: ["latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// });

const dtiSAU = localfont({
  src: [
    {
      path: "./fonts/Milk.ttf",
      weight: "400",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "DTI Coffee Cafe",
  description: "Dti forever",
  keywords: ["coffee", "cafe", "DTI"],
  icons: {
    icon: "/globe.svg",
  },
  authors: [
    {
      name: "Michang Team",
      url: "https://michang.dev",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={dtiSAU.className}>{children}</body>
    </html>
  );
}
