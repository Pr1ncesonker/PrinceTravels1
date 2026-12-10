import type { Metadata } from "next";
import { Bus, CarFront, Clock, Fuel, MapPinned, ShieldCheck } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { FLEET, SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Taxi & Tempo Traveller hire in Haridwar",
  description: "Book a Swift Dzire, Ertiga, Bolero, Innova or Tempo Traveller with driver from Haridwar, Rishikesh and Dehradun for Chardham and Uttarakhand trips.",
};

export const revalidate = 300;

const ROUTES = [
  "Haridwar / Rishikesh railway station & bus stand transfers",
  "Dehradun Jolly Grant airport pickup and drop",
  "Chardham, Do Dham and Kedarnath taxi",
  "Mussoorie, Chopta, Auli and other hill stations",
  "Delhi and NCR to Haridwar / Rishikesh",
  "Outstation trips to Himachal Pradesh",
];

const POINTS = [
  { icon: ShieldCheck, title: "Experienced hill drivers", text: "Drivers who know Garhwal roads, weather and stops." },
  { icon: Clock, title: "Available day and night", text: "Early-morning starts and late arrivals are fine." },
  { icon: Fuel, title: "Clear pricing", text: "We tell you exactly what is included before you confirm." },
  { icon: MapPinned, title: "Pickup anywhere", text: "Hotel, station, airport or ashram in Haridwar, Rishikesh and Dehradun." },
];

export default function TaxiPage() {
  return (
    <>
      <PageHero title="Taxi & Tempo Traveller hire" subtitle="Cars and Tempo Travellers with driver, from Haridwar, Rishikesh and Dehradun." crumbs={[{ label: "Taxi hire" }]} />
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_26rem]">
        <div>
          <SectionHeading eyebrow="Our fleet" title="Pick the right vehicle" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {FLEET.map((v) => (
              <div key={v.name} className="flex gap-4 rounded-3xl border border-sand-deep p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lagoon-light text-lagoon">
                  {v.name === "Tempo Traveller" ? <Bus size={24} /> : <CarFront size={24} />}
                </span>
                <div>
                  <h3 className="font-bold">{v.name}</h3>
                  <p className="text-sm font-semibold text-saffron-dark">{v.seats}</p>
                  <p className="mt-1 text-sm text-ink-soft">{v.use}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="font-display mt-14 text-3xl font-semibold">Popular routes</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {ROUTES.map((r) => (
              <li key={r} className="flex items-start gap-3 rounded-2xl bg-sand p-4"><MapPinned size={18} className="mt-0.5 shrink-0 text-lagoon" /> {r}</li>
            ))}
          </ul>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {POINTS.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="text-lagoon" size={26} />
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-sand-deep bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">Book a taxi</h2>
            <p className="mt-1 text-sm text-ink-soft">Tell us the route and date. We reply with the fare quickly.</p>
            <div className="mt-5">
              <BookingForm kind="taxi" />
            </div>
          </div>
          <a href={whatsappLink("Hi, I need a taxi.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-center">
            Or WhatsApp {SITE.phone}
          </a>
        </aside>
      </section>
    </>
  );
}
