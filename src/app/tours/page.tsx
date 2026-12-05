import type { Metadata } from "next";
import Link from "next/link";
import { getDestinations, getTours } from "@/lib/data";
import { CATEGORIES } from "@/lib/types";
import { PageHero } from "@/components/PageHero";
import { TourCard } from "@/components/TourCard";

export const metadata: Metadata = { title: "Tour packages" };

type SP = Promise<Record<string, string | string[] | undefined>>;

function one(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function ToursPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const values = {
    q: one(sp.q) ?? "",
    destination: one(sp.destination) ?? "",
    category: one(sp.category) ?? "",
    days: one(sp.days) ?? "",
    budget: one(sp.budget) ?? "",
    sort: one(sp.sort) ?? "",
  };
  const [tours, destinations] = await Promise.all([
    getTours({
      q: values.q || undefined,
      destination: values.destination || undefined,
      category: values.category || undefined,
      maxDays: Number(values.days) || undefined,
      maxPrice: Number(values.budget) || undefined,
      sort: values.sort || undefined,
    }),
    getDestinations(),
  ]);
  const hasFilters = Object.entries(values).some(([k, v]) => k !== "sort" && v);

  return (
    <>
      <PageHero title="Find your next journey" subtitle="Filter by place, style, length and budget." crumbs={[{ label: "Tours" }]} />
      <div className="container-x grid gap-10 py-16 lg:grid-cols-[18rem_1fr]">
        <aside>
          <form className="space-y-5 rounded-3xl bg-sand p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-xl font-semibold">Filter tours</h2>
            <div>
              <label className="label" htmlFor="f-q">Keyword</label>
              <input id="f-q" name="q" defaultValue={values.q} placeholder="e.g. houseboat" className="field" />
            </div>
            <div>
              <label className="label" htmlFor="f-dest">Destination</label>
              <select id="f-dest" name="destination" defaultValue={values.destination} className="field">
                <option value="">Anywhere</option>
                {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
              </select>
            </div>
            <fieldset>
              <legend className="label">Trip type</legend>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm"><input type="radio" name="category" value="" defaultChecked={!values.category} className="accent-lagoon" /> Any</label>
                {CATEGORIES.map((c) => (
                  <label key={c.value} className="flex items-center gap-2 text-sm">
                    <input type="radio" name="category" value={c.value} defaultChecked={values.category === c.value} className="accent-lagoon" /> {c.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label className="label" htmlFor="f-days">Max duration</label>
              <select id="f-days" name="days" defaultValue={values.days} className="field">
                <option value="">Any length</option>
                <option value="5">Up to 5 days</option>
                <option value="7">Up to 7 days</option>
                <option value="10">Up to 10 days</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="f-budget">Max budget (per person)</label>
              <select id="f-budget" name="budget" defaultValue={values.budget} className="field">
                <option value="">Any budget</option>
                <option value="25000">₹25,000</option>
                <option value="50000">₹50,000</option>
                <option value="100000">₹1,00,000</option>
                <option value="200000">₹2,00,000</option>
              </select>
            </div>
            <input type="hidden" name="sort" value={values.sort} />
            <button className="btn btn-dark w-full">Apply filters</button>
            {hasFilters && <Link href="/tours" className="block text-center text-sm font-semibold text-lagoon">Clear all</Link>}
          </form>
        </aside>
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-ink-soft"><strong className="text-ink">{tours.length}</strong> {tours.length === 1 ? "tour" : "tours"} found</p>
            <form className="flex items-center gap-2">
              {Object.entries(values).filter(([k, v]) => k !== "sort" && v).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
              <label htmlFor="sort" className="text-sm font-semibold">Sort by</label>
              <select id="sort" name="sort" defaultValue={values.sort} className="field !w-auto !py-2">
                <option value="">Recommended</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="duration">Shortest first</option>
                <option value="rating">Top rated</option>
              </select>
              <button className="btn btn-ghost !py-2 text-ink">Go</button>
            </form>
          </div>
          {tours.length > 0 ? (
            <div className="mt-8 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
              {tours.map((t) => <TourCard key={t.id} tour={t} />)}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-ink/20 p-12 text-center">
              <p className="font-display text-2xl">No tours match those filters.</p>
              <p className="mt-2 text-ink-soft">Try widening your search, or ask us to build a custom trip.</p>
              <Link href="/contact" className="btn btn-primary mt-6">Request a custom trip</Link>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
