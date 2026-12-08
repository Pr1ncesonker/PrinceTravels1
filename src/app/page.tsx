import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Headphones,
  HeartHandshake,
  Bus,
  CarFront,
  Footprints,
  Landmark,
  MapPinned,
  Mountain,
  Quote,
  Route,
  School,
  Wallet,
} from "lucide-react";
import { FLEET, SITE, whatsappLink } from "@/lib/site";
import { getDestinations, getFeaturedTours, getPosts, getTestimonials } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { SafeImage } from "@/components/SafeImage";
import { SearchForm } from "@/components/SearchForm";
import { SectionHeading } from "@/components/SectionHeading";
import { TourCard } from "@/components/TourCard";
import { DestinationCard } from "@/components/DestinationCard";

// Pre-built and refreshed every 5 minutes (admin edits refresh it at once).
export const revalidate = 300;

const IMG = "https://travelwithbhawani.com/wp-content/uploads/2025/02";
const HERO_IMAGE = `${IMG}/har-ki-pauri-haridwar-uttarakhand.jpg`;
const ABOUT_IMAGE = `${IMG}/kedarnath-scaled.jpg`;

const CATEGORY_TILES = [
  { value: "pilgrimage", label: "Pilgrimage", icon: Landmark },
  { value: "hill-station", label: "Hill stations", icon: Mountain },
  { value: "trek", label: "Treks", icon: Footprints },
  { value: "day-trip", label: "Day trips", icon: MapPinned },
  { value: "road-trip", label: "Road trips", icon: Route },
];

const REASONS = [
  { icon: Headphones, title: "24/7 support & flexible payments", text: "Call or WhatsApp us any time during your trip. Pay in a way that suits you." },
  { icon: Wallet, title: "Custom itineraries, best price", text: "Every trip is planned around your dates, group and budget, at a fair price." },
  { icon: HeartHandshake, title: "Experienced guides on request", text: "Local guides who know the temples, treks and stories of Uttarakhand." },
  { icon: School, title: "School & group trips", text: "We organise school trips, corporate outings and large family groups." },
];

export default async function Home() {
  const [destinations, tours, testimonials, posts] = await Promise.all([
    getDestinations(),
    getFeaturedTours(6),
    getTestimonials(),
    getPosts(3),
  ]);
  const featuredDestinations = destinations.filter((d) => d.featured).slice(0, 5);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10">
          <SafeImage src={HERO_IMAGE} alt="Mountain lake at sunrise" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
        </div>
        <div className="container-x pt-24 pb-40 md:pt-32 md:pb-48">
          <div className="max-w-2xl text-white">
            <span className="eyebrow !text-saffron">Experience the best · Haridwar, Uttarakhand</span>
            <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] md:text-7xl">
              Your yatra, planned the <em className="text-saffron">perfect</em> way.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              Chardham and Do Dham Yatra, Rishikesh, Mussoorie, Chopta and Manali — safe, reliable and affordable trips with our own vehicles and drivers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/tours" className="btn btn-primary">See packages <ArrowRight size={18} /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-white">WhatsApp {SITE.phone}</a>
            </div>
          </div>
        </div>
      </section>
      <div className="container-x relative z-10 -mt-24 md:-mt-20">
        <SearchForm destinations={destinations} />
      </div>

      {/* Trip types */}
      <section className="container-x py-20">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORY_TILES.map(({ value, label, icon: Icon }) => (
            <Link
              key={value}
              href={`/tours?category=${value}`}
              className="group flex flex-col items-center gap-3 rounded-3xl border border-sand-deep bg-sand/60 p-6 text-center transition hover:border-saffron hover:bg-white"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-white text-lagoon shadow-sm transition group-hover:bg-saffron group-hover:text-ink">
                <Icon size={26} />
              </span>
              <span className="font-bold text-ink">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-sand py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Destinations" title="Sacred towns and Himalayan escapes" />
            <Link href="/destinations" className="btn btn-dark">All destinations <ArrowRight size={18} /></Link>
          </div>
          {featuredDestinations.length > 0 ? (
            <div className="mt-12 grid auto-rows-[16rem] gap-5 md:grid-cols-4">
              {featuredDestinations.map((d, i) => (
                <DestinationCard
                  key={d.id}
                  destination={d}
                  tourCount={d.tour_count}
                  className={i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-2" : ""}
                />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </section>

      {/* Featured tours */}
      <section className="container-x py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Popular packages" title="Yatras and tours our travellers love" text="Every package can be changed to fit your dates, group and budget." />
          <Link href="/tours" className="btn btn-ghost text-ink">View all tours <ArrowRight size={18} /></Link>
        </div>
        {tours.length > 0 ? (
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((t) => <TourCard key={t.id} tour={t} />)}
          </div>
        ) : (
          <EmptyState />
        )}
      </section>

      {/* Why us */}
      <section className="bg-ink py-20 text-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
              <SafeImage src={ABOUT_IMAGE} alt="Kedarnath temple" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-3xl bg-saffron p-6 text-ink shadow-xl md:-right-6">
              <p className="font-display text-5xl font-semibold">{SITE.years}</p>
              <p className="font-semibold">years on Uttarakhand roads</p>
            </div>
          </div>
          <div>
            <SectionHeading
              light
              eyebrow="Why Shree Yatraa"
              title="Safe, reliable and affordable travel"
              text="Our own fleet, experienced hill drivers and a team that has run family, pilgrimage, school and corporate trips for over 11 years."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {REASONS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <Icon className="text-saffron" size={28} />
                  <h3 className="mt-4 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-white/70">{text}</p>
                </div>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                ["11+", "Years of service"],
                ["2,000+", "Happy customers"],
                ["24/7", "Support on the road"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-semibold text-saffron">{n}</dt>
                  <dd className="text-sm text-white/70">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section className="bg-sand py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Our fleet" title="Well-kept vehicles for every group size" text="Every vehicle comes with an experienced driver who knows the hill roads." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {FLEET.map((v) => (
              <div key={v.name} className="rounded-3xl bg-white p-6 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-lagoon-light text-lagoon">
                  {v.name === "Tempo Traveller" ? <Bus size={26} /> : <CarFront size={26} />}
                </span>
                <h3 className="mt-4 text-lg font-bold">{v.name}</h3>
                <p className="text-sm font-semibold text-saffron">{v.seats}</p>
                <p className="mt-2 text-sm text-ink-soft">{v.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="container-x py-20">
          <SectionHeading center eyebrow="Traveller stories" title="What our travellers say" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <figure key={t.id} className="flex flex-col rounded-3xl bg-sand p-8">
                <Quote className="text-saffron" size={36} />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-saffron font-display text-xl font-semibold text-ink">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-bold">{t.name}</span>
                    <span className="flex items-center gap-2 text-sm text-ink-soft">{t.location}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-lagoon px-8 py-14 text-white md:px-16">
          <Compass className="absolute -right-10 -top-10 text-white/10" size={260} />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold md:text-5xl">Planning a yatra or a group trip?</h2>
            <p className="mt-4 text-lg text-white/80">Tell us your dates, number of people and places you want to see. We&apos;ll send a custom plan and price — free.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Chat on WhatsApp <ArrowRight size={18} /></a>
              <Link href="/contact" className="btn btn-ghost text-white">Send an enquiry</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Journal */}
      {posts.length > 0 && (
        <section className="container-x py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Travel blog" title="Yatra tips and guides" />
            <Link href="/blog" className="btn btn-ghost text-ink">Read the blog <ArrowRight size={18} /></Link>
          </div>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <SafeImage src={p.cover_url} alt={p.title} sizes="(min-width: 768px) 33vw, 100vw" className="transition duration-500 group-hover:scale-105" />
                </div>
                <p className="mt-4 text-sm font-semibold text-lagoon">{formatDate(p.published_at)} · {p.author}</p>
                <h3 className="font-display mt-2 text-xl font-semibold group-hover:text-lagoon">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function EmptyState() {
  return (
    <p className="mt-12 rounded-3xl border border-dashed border-ink/20 p-10 text-center text-ink-soft">
      Content is on its way. Check back soon.
    </p>
  );
}
