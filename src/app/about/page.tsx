import type { Metadata } from "next";
import Link from "next/link";
import { Bus, Headphones, Route, School, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SafeImage } from "@/components/SafeImage";
import { SectionHeading } from "@/components/SectionHeading";
import { FLEET, SITE, whatsappLink } from "@/lib/site";

// Pre-built and refreshed every 5 minutes (admin edits refresh it at once).
export const revalidate = 300;

export const metadata: Metadata = {
  title: "About us",
  description: "Shree Yatraa by Bhawani Travels — over 11 years of Chardham, Uttarakhand and Himachal trips from Haridwar.",
};

const VALUES = [
  { icon: Headphones, title: "24/7 support & flexible payments", text: "Someone from our team is a call or WhatsApp away throughout your trip." },
  { icon: Route, title: "Custom itineraries", text: "Your dates, your group, your pace — with a best price guarantee." },
  { icon: Users, title: "Expert guides on request", text: "Experienced local guides for temples, treks and sightseeing." },
  { icon: School, title: "School trip organiser", text: "Safe, well-planned school, college and corporate group tours." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Shree Yatraa" subtitle="Safe, reliable and affordable travel from Haridwar." crumbs={[{ label: "About" }]} />
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem]">
          <SafeImage src="https://travelwithbhawani.com/wp-content/uploads/2025/02/Tunganath-Trek-Uttarakhand.webp" alt="Tungnath temple trek" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div>
          <SectionHeading eyebrow="Our story" title={`${SITE.years} years of yatras and journeys`} />
          <div className="prose-tour mt-6 text-lg text-ink-soft">
            <p>
              Shree Yatraa is run by {SITE.legalName}, based in Haripur Kalan, Haridwar. For over 11 years we have taken families,
              pilgrims, schools and companies across Uttarakhand and Himachal Pradesh.
            </p>
            <p>
              We run our own well-maintained fleet — from Swift Dzire and Innova to Tempo Travellers of up to 26 seats — with
              experienced drivers who know the hill roads to Kedarnath, Badrinath, Gangotri and Yamunotri.
            </p>
            <p>Pilgrimage, adventure or a relaxed holiday: tell us how you want to travel, and we plan the rest.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tours" className="btn btn-primary">See our packages</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-dark">WhatsApp us</a>
          </div>
        </div>
      </section>
      <section className="bg-sand py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Why choose us" title="What you can count on" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl bg-white p-7">
                <Icon className="text-lagoon" size={30} />
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-x py-20">
        <SectionHeading eyebrow="Our fleet" title="Vehicles for every group" />
        <div className="mt-10 overflow-hidden rounded-3xl border border-sand-deep">
          <table className="w-full text-left">
            <thead className="bg-sand text-sm uppercase tracking-wider text-ink-soft">
              <tr><th className="p-4">Vehicle</th><th className="p-4">Seats</th><th className="hidden p-4 sm:table-cell">Best for</th></tr>
            </thead>
            <tbody>
              {FLEET.map((v) => (
                <tr key={v.name} className="border-t border-sand-deep">
                  <td className="flex items-center gap-3 p-4 font-semibold"><Bus size={18} className="text-lagoon" /> {v.name}</td>
                  <td className="p-4">{v.seats}</td>
                  <td className="hidden p-4 text-ink-soft sm:table-cell">{v.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 flex items-center gap-2 text-ink-soft"><ShieldCheck size={18} className="text-lagoon" /> All vehicles come with an experienced driver; tolls, parking and fuel are covered in our package quotes.</p>
      </section>
    </>
  );
}
