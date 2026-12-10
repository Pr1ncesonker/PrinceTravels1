import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FAQS } from "@/lib/faq";
import { SITE, whatsappLink } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Booking, vehicles, Char Dham Yatra timing, registration and more." };

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero title="Frequently asked questions" subtitle="Quick answers about booking and travelling with us." crumbs={[{ label: "FAQ" }]} />
      <section className="container-x max-w-3xl py-16">
        <div className="divide-y divide-sand-deep rounded-3xl border border-sand-deep">
          {FAQS.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                {f.q}
                <ChevronDown className="shrink-0 transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-sand p-8 text-center">
          <h2 className="font-display text-2xl font-semibold">Still have a question?</h2>
          <p className="mt-2 text-ink-soft">Call or WhatsApp us on {SITE.phone}.</p>
          <a href={whatsappLink("Hi, I have a question.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">Ask on WhatsApp</a>
        </div>
      </section>
      <JsonLd data={jsonLd} />
    </>
  );
}
