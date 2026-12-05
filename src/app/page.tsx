import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  Headphones,
  HeartHandshake,
  Landmark,
  Mountain,
  Palmtree,
  Quote,
  Building2,
  Trees,
  Heart,
  Wallet,
} from "lucide-react";
import { getDestinations, getFeaturedTours, getPosts, getTestimonials } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { SafeImage } from "@/components/SafeImage";
import { SearchForm } from "@/components/SearchForm";
import { SectionHeading } from "@/components/SectionHeading";
import { TourCard } from "@/components/TourCard";
import { DestinationCard } from "@/components/DestinationCard";
import { Stars } from "@/components/Stars";

const HERO_IMAGE = "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=80";
const ABOUT_IMAGE = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80";

const CATEGORY_TILES = [
  { value: "adventure", label: "Adventure", icon: Mountain },
  { value: "beach", label: "Beach", icon: Palmtree },
  { value: "heritage", label: "Heritage", icon: Landmark },
  { value: "honeymoon", label: "Honeymoon", icon: Heart },
  { value: "nature", label: "Nature", icon: Trees },
  { value: "city", label: "City break", icon: Building2 },
];

const REASONS = [
  { icon: BadgeCheck, title: "Hand-checked stays", text: "Every hotel and camp is visited by our team before it goes in a package." },
  { icon: Wallet, title: "Honest pricing", text: "Clear inclusions and no surprise add-ons at checkout." },
  { icon: Headphones, title: "24×7 trip support", text: "One WhatsApp number answered by a real person, day and night." },
  { icon: HeartHandshake, title: "Flexible plans", text: "Change dates or tweak the itinerary — we build around you." },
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
            <span className="eyebrow !text-saffron">Explore India &amp; beyond</span>
            <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] md:text-7xl">
              Holidays planned like you&apos;re <em className="text-saffron">royalty</em>.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              Curated tours to palaces, peaks and private islands — with every transfer, stay and surprise taken care of.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/tours" className="btn btn-primary">Browse tours <ArrowRight size={18} /></Link>
              <Link href="/contact" className="btn btn-ghost text-white">Talk to an expert</Link>
            </div>
          </div>
        </div>
      </section>
      <div className="container-x relative z-10 -mt-24 md:-mt-20">
        <SearchForm destinations={destinations} />
      </div>

      {/* Trip types */}
      <section className="container-x py-20">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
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
            <SectionHeading eyebrow="Top destinations" title="Where will you wake up next?" />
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
          <SectionHeading eyebrow="Popular packages" title="Trips our travellers love" text="Small groups, great guides and stays with character." />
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
              <SafeImage src={ABOUT_IMAGE} alt="Traveller planning a trip with a map" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-3xl bg-saffron p-6 text-ink shadow-xl md:-right-6">
              <p className="font-display text-5xl font-semibold">12+</p>
              <p className="font-semibold">years of planning trips</p>
            </div>
          </div>
          <div>
            <SectionHeading
              light
              eyebrow="Why PrinceTravels"
              title="We sweat the details so you don't have to"
              text="From the first call to the ride home, a single trip designer looks after your holiday."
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
                ["25k+", "Happy travellers"],
                ["120+", "Curated tours"],
                ["4.8/5", "Average rating"],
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

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="container-x py-20">
          <SectionHeading center eyebrow="Traveller stories" title="Postcards from our guests" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.id} className="flex flex-col rounded-3xl bg-sand p-8">
                <Quote className="text-saffron" size={36} />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <span className="relative size-12 overflow-hidden rounded-full">
                    <SafeImage src={t.avatar_url} alt={t.name} sizes="48px" />
                  </span>
                  <span>
                    <span className="block font-bold">{t.name}</span>
                    <span className="flex items-center gap-2 text-sm text-ink-soft">{t.location} · <Stars value={t.rating} size={12} /></span>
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
            <h2 className="font-display text-3xl font-semibold md:text-5xl">Can&apos;t find the perfect trip?</h2>
            <p className="mt-4 text-lg text-white/80">Tell us your dates, budget and dream list. We&apos;ll send a custom itinerary within 24 hours — free.</p>
            <Link href="/contact" className="btn btn-primary mt-8">Design my trip <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Journal */}
      {posts.length > 0 && (
        <section className="container-x py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Travel journal" title="Tips, guides & inspiration" />
            <Link href="/blog" className="btn btn-ghost text-ink">Read the journal <ArrowRight size={18} /></Link>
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
