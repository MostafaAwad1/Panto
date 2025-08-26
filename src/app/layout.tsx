import type { Metadata } from "next";
import { Cairo, Roboto_Mono } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin"],
});
const Robot = Roboto_Mono({
  variable: "--font-Roboto_Mono ",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Panto",
  description: "Online Furniture Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cairo.className}  antialiased`}>{children}</body>
    </html>
  );
}
