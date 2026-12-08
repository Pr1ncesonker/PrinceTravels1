import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Shree Yatraa — Chardham Yatra & Uttarakhand Tours from Haridwar", template: "%s | Shree Yatraa" },
  description:
    "Chardham and Do Dham Yatra, Haridwar, Rishikesh, Mussoorie, Chopta and Manali tours with our own cars and Tempo Travellers. Based in Haridwar, 24/7 support.",
  openGraph: { siteName: SITE.name, locale: "en_IN", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
