import type { Metadata } from "next";
import { Familjen_Grotesk, DM_Mono } from "next/font/google";
import { RELEASE } from "@/lib/content";
import "./globals.css";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: `${RELEASE.artist} — ${RELEASE.title}`,
  description: "Private pre-release listening. Not for distribution.",
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: "/art/cover-512.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${familjen.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
