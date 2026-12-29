import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FESI_TailwindCSS",
  description: "프론트 단기심화, Tailwind css 예제",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <body className="w-[100dvw] h-[100dvh] flex-col items-center justify-center">
        {children}
      </body>
    </html>
  );
}
