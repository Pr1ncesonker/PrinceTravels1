import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BedDouble, Bus, CarFront, Landmark, Mountain, School, UserRoundCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Our services", description: "Char Dham packages, taxi and Tempo Traveller hire, hotel bookings, guides and group trips from Haridwar." };

const SERVICES = [
  { icon: Landmark, title: "Char Dham & Do Dham Yatra", text: "Complete pilgrimage packages to Yamunotri, Gangotri, Kedarnath and Badrinath with transport, stays and support.", href: "/tours?category=pilgrimage", cta: "See yatra packages" },
  { icon: Mountain, title: "Uttarakhand & Himachal tours", text: "Rishikesh, Mussoorie, Chopta–Tungnath, Manali and more — planned around your dates and budget.", href: "/tours", cta: "Browse tours" },
  { icon: CarFront, title: "Taxi hire", text: "Swift Dzire, Ertiga, Bolero and Innova with experienced drivers for local sightseeing, airport and outstation trips.", href: "/taxi", cta: "Book a taxi" },
  { icon: Bus, title: "Tempo Traveller hire", text: "13, 17, 20 and 26-seat Tempo Travellers for families, groups and yatras.", href: "/taxi", cta: "Book a Tempo Traveller" },
  { icon: BedDouble, title: "Hotel bookings", text: "Budget, standard and premium stays along the yatra route and in hill stations.", href: "/contact", cta: "Ask for hotels" },
  { icon: UserRoundCheck, title: "Local guides", text: "Experienced guides for temples, treks and sightseeing, on request.", href: "/contact", cta: "Ask for a guide" },
  { icon: School, title: "School & corporate trips", text: "Safe, well-planned trips for schools, colleges and companies, with group vehicles and stays.", href: "/contact", cta: "Plan a group trip" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our services" subtitle="Everything you need for a smooth trip in Uttarakhand." crumbs={[{ label: "Services" }]} />
      <section className="container-x grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ icon: Icon, title, text, href, cta }) => (
          <div key={title} className="flex flex-col rounded-3xl border border-sand-deep p-7">
            <span className="grid size-14 place-items-center rounded-2xl bg-lagoon-light text-lagoon"><Icon size={26} /></span>
            <h2 className="mt-5 text-xl font-bold">{title}</h2>
            <p className="mt-2 flex-1 text-ink-soft">{text}</p>
            <Link href={href} className="mt-5 inline-flex items-center gap-2 font-bold text-lagoon">{cta} <ArrowRight size={16} /></Link>
          </div>
        ))}
      </section>
      <section className="container-x pb-20">
        <div className="rounded-[2.5rem] bg-ink p-10 text-center text-white">
          <h2 className="font-display text-3xl font-semibold">Need something else?</h2>
          <p className="mt-3 text-white/80">Tell us what you&apos;re planning and we&apos;ll put it together.</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">Chat on WhatsApp</a>
        </div>
      </section>
    </>
  );
}
