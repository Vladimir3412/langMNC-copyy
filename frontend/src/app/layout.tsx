import Script from 'next/script';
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

         <Script src="https://api-maps.yandex.ru/v3/?apikey=3a4e3a06-2c98-4135-967d-232868377d3a&lang=ru_RU" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
