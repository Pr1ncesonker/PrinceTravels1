import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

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
        <MobileCallBar />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: SITE.name,
            alternateName: SITE.legalName,
            url: SITE.url,
            telephone: SITE.phone,
            email: SITE.email,
            address: { "@type": "PostalAddress", streetAddress: SITE.address, addressLocality: "Haridwar", addressRegion: "Uttarakhand", postalCode: "249401", addressCountry: "IN" },
            areaServed: ["Uttarakhand", "Himachal Pradesh"],
            sameAs: [SITE.instagram],
          }}
        />
      </body>
    </html>
  );
}
