import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

/* Both faces are subset to Latin and self-hosted, so a page load never waits
   on a font CDN. Licences sit beside the files in src/fonts. */
const anton = localFont({
  src: "../fonts/Anton-Latin.woff2",
  variable: "--font-anton",
  display: "swap",
  weight: "400",
});

const dmSans = localFont({
  src: "../fonts/DMSans-Latin.woff2",
  variable: "--font-dm-sans",
  display: "swap",
  weight: "100 1000",
});

export const metadata: Metadata = {
  title: "Arenda — rent a home or a car in Uzbekistan",
  description:
    "Browse homes and cars for rent across Uzbekistan, book by the day, and track the request through to payment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${dmSans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <StoreProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
