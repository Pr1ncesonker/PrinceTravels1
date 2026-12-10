import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

const DETAILS = [
  { icon: Phone, label: "Call or WhatsApp", value: SITE.phone, href: SITE.phoneHref },
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, label: "Office", value: SITE.address, href: "https://maps.google.com/?q=Bhawani+Travels+Haripur+Kalan+Haridwar" },
  { icon: Clock, label: "Hours", value: "Open every day · 24/7 support for travellers" },
];

export const revalidate = 300;

export default function ContactPage() {
  return (
    <>
      <PageHero title="Let's plan your trip" subtitle="Tell us where you'd like to go. We usually reply within a few hours." crumbs={[{ label: "Contact" }]} />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {DETAILS.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex gap-4 rounded-3xl bg-sand p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron text-ink"><Icon size={22} /></span>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-ink-soft">{label}</p>
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-1 block break-words text-lg font-semibold hover:text-lagoon">{value}</a>
                ) : (
                  <p className="mt-1 text-lg font-semibold">{value}</p>
                )}
              </div>
            </div>
          ))}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-center">Chat on WhatsApp</a>
        </div>
        <div className="rounded-3xl border border-sand-deep bg-white p-8 shadow-[0_10px_40px_-20px_rgba(14,36,51,0.3)]">
          <h2 className="font-display text-3xl font-semibold">Send us a message</h2>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>
      </div>
      <div className="container-x pb-16">
        <iframe
          title="Map: Bhawani Travels, Haripur Kalan, Haridwar"
          src="https://www.google.com/maps?q=Umiya+Dham+Ashram,+Haripur+Kalan,+Haridwar&output=embed"
          className="h-80 w-full rounded-3xl border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  );
}
