"use client";

import { useActionState } from "react";
import { saveTour } from "@/app/actions/admin";
import { CATEGORIES, type Destination, type Tour } from "@/lib/types";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

export function TourForm({ tour, destinations }: { tour?: Tour; destinations: Pick<Destination, "id" | "name">[] }) {
  const [state, action] = useActionState(saveTour, undefined);
  const itinerary = (tour?.itinerary ?? []).map((d) => `${d.title} | ${d.details}`).join("\n");
  return (
    <form action={action} className="space-y-6 rounded-3xl bg-white p-6">
      {tour && <input type="hidden" name="id" value={tour.id} />}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title" name="title" defaultValue={tour?.title} required />
        <Field label="URL slug (optional)" name="slug" defaultValue={tour?.slug} />
        <div>
          <label className="label" htmlFor="destination_id">Destination</label>
          <select id="destination_id" name="destination_id" defaultValue={tour?.destination_id ?? ""} className="field">
            <option value="">— None —</option>
            {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue={tour?.category ?? "adventure"} className="field">
            {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <Field label="Price (₹ per person)" name="price" type="number" defaultValue={tour?.price} required />
        <Field label="Old price (optional, shows discount)" name="old_price" type="number" defaultValue={tour?.old_price ?? ""} />
        <Field label="Duration (days)" name="duration_days" type="number" defaultValue={tour?.duration_days ?? 5} required />
        <Field label="Max group size" name="group_size" type="number" defaultValue={tour?.group_size ?? 12} />
        <div>
          <label className="label" htmlFor="difficulty">Difficulty</label>
          <select id="difficulty" name="difficulty" defaultValue={tour?.difficulty ?? "Easy"} className="field">
            {["Easy", "Moderate", "Challenging"].map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <Field label="Cover image URL" name="image_url" defaultValue={tour?.image_url ?? ""} />
      </div>
      <Area label="Summary (one or two sentences)" name="summary" rows={2} defaultValue={tour?.summary} />
      <Area label="Description (blank line between paragraphs)" name="description" rows={5} defaultValue={tour?.description} />
      <div className="grid gap-4 md:grid-cols-2">
        <Area label="Highlights (one per line)" name="highlights" defaultValue={tour?.highlights.join("\n")} />
        <Area label="Gallery image URLs (one per line)" name="gallery" defaultValue={tour?.gallery.join("\n")} />
        <Area label="Included (one per line)" name="includes" defaultValue={tour?.includes.join("\n")} />
        <Area label="Not included (one per line)" name="excludes" defaultValue={tour?.excludes.join("\n")} />
      </div>
      <Area label='Itinerary (one day per line: "Title | details")' name="itinerary" rows={7} defaultValue={itinerary} />
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="published" defaultChecked={tour?.published ?? true} className="size-4 accent-lagoon" /> Published</label>
        <label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="featured" defaultChecked={tour?.featured ?? false} className="size-4 accent-lagoon" /> Featured on home page</label>
      </div>
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">{tour ? "Save changes" : "Create tour"}</SubmitButton>
    </form>
  );
}

function Field({ label, name, ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} className="field" {...rest} />
    </div>
  );
}

function Area({ label, name, rows = 4, defaultValue }: { label: string; name: string; rows?: number; defaultValue?: string | null }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <textarea id={name} name={name} rows={rows} defaultValue={defaultValue ?? ""} className="field" />
    </div>
  );
}
