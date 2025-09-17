import { Oswald } from 'next/font/google'
import type { Metadata } from "next";
import "./globals.css";

export const oswald = Oswald({
 subsets: ["cyrillic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});


export const metadata: Metadata = {
  title: "Мастер на час",
  description: "Мастер на час MasterOk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<html lang="ru" className={oswald.className}>
      <body>
        {children}
      </body>
    </html>
  );
}
