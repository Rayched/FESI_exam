import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RootHeader from "./_components/Header";

export const metadata: Metadata = {
  title: "FESI_TailwindCSS",
  description: "프론트 단기심화, Tailwind css 예제",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <body>
        <RootHeader />
        {children}
      </body>
    </html>
  );
}
