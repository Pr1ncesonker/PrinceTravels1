import { Search } from "lucide-react";
import { CATEGORIES, type Destination } from "@/lib/types";

export function SearchForm({
  destinations,
  values = {},
}: {
  destinations: Pick<Destination, "slug" | "name">[];
  values?: Record<string, string | undefined>;
}) {
  return (
    <form action="/tours" className="grid gap-4 rounded-3xl bg-white p-5 shadow-[0_20px_60px_-20px_rgba(14,36,51,0.45)] md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-end md:p-6">
      <div>
        <label className="label" htmlFor="s-dest">Destination</label>
        <select id="s-dest" name="destination" defaultValue={values.destination ?? ""} className="field">
          <option value="">Anywhere</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>{d.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="s-cat">Trip type</label>
        <select id="s-cat" name="category" defaultValue={values.category ?? ""} className="field">
          <option value="">Any type</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="s-days">Duration</label>
        <select id="s-days" name="days" defaultValue={values.days ?? ""} className="field">
          <option value="">Any length</option>
          <option value="5">Up to 5 days</option>
          <option value="7">Up to 7 days</option>
          <option value="10">Up to 10 days</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="s-budget">Budget per person</label>
        <select id="s-budget" name="budget" defaultValue={values.budget ?? ""} className="field">
          <option value="">Any budget</option>
          <option value="25000">Under ₹25,000</option>
          <option value="50000">Under ₹50,000</option>
          <option value="100000">Under ₹1,00,000</option>
          <option value="200000">Under ₹2,00,000</option>
        </select>
      </div>
      <button type="submit" className="btn btn-dark h-[46px]">
        <Search size={18} /> Search
      </button>
    </form>
  );
}
