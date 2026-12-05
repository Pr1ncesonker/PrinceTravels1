import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getSession } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

const DETAILS = [
  { icon: Phone, label: "Call or WhatsApp", value: "+91 90000 00000" },
  { icon: Mail, label: "Email", value: "hello@princetravels.example" },
  { icon: MapPin, label: "Office", value: "2nd Floor, Sample Towers, Connaught Place, New Delhi" },
  { icon: Clock, label: "Hours", value: "Mon – Sat, 9:00 am – 7:00 pm IST" },
];

export default async function ContactPage() {
  const session = await getSession();
  return (
    <>
      <PageHero title="Let's plan your trip" subtitle="Tell us where you'd like to go. We reply within one working day." crumbs={[{ label: "Contact" }]} />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {DETAILS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-4 rounded-3xl bg-sand p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron text-ink"><Icon size={22} /></span>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-ink-soft">{label}</p>
                <p className="mt-1 text-lg font-semibold">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-3xl border border-sand-deep bg-white p-8 shadow-[0_10px_40px_-20px_rgba(14,36,51,0.3)]">
          <h2 className="font-display text-3xl font-semibold">Send us a message</h2>
          <div className="mt-6">
            <EnquiryForm defaultName={session?.profile?.full_name ?? ""} defaultEmail={session?.email ?? ""} />
          </div>
        </div>
      </div>
    </>
  );
}
