import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lora, Vazirmatn } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-vazir",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "اعلامیه ترحیم",
  description:
    "طراحی دلنشین و محترمانه برای اعلامیه ترحیم به زبان فارسی با امکان شخصی سازی جزئیات",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${vazir.variable} ${lora.variable} bg-obsidian-900 text-obsidian-50 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
