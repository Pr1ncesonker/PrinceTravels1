import Link from "next/link";
import { Download } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { deleteBooking, updateBooking } from "@/app/actions/admin";
import { formatDate, formatPrice } from "@/lib/format";
import type { Booking } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";
import { ConfirmButton } from "@/components/ConfirmButton";

export const metadata = { title: "Bookings" };

const STATUSES = ["all", "pending", "confirmed", "completed", "cancelled"];

function waLink(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  const full = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${full}?text=${encodeURIComponent(text)}`;
}

export default async function AdminBookings({ searchParams }: { searchParams: Promise<{ status?: string; kind?: string }> }) {
  const { status = "all", kind = "all" } = await searchParams;
  const supabase = (await createClient())!;
  let query = supabase.from("bookings").select("*, tour:tours(title, slug)").order("travel_date", { ascending: true });
  if (status !== "all") query = query.eq("status", status);
  if (kind !== "all") query = query.eq("kind", kind);
  const { data } = await query;
  const bookings = (data ?? []) as Booking[];
  const link = (s: string, k: string) => `/admin/bookings?status=${s}&kind=${k}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold">Bookings</h1>
        <a download href="/admin/export/bookings" className="btn btn-ghost text-ink"><Download size={18} /> Download CSV</a>
      </div>
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <Link key={s} href={link(s, kind)} className={`rounded-full px-4 py-2 text-sm font-bold capitalize ${status === s ? "bg-ink text-white" : "bg-white"}`}>{s}</Link>
        ))}
        <span className="mx-2 w-px bg-ink/15" />
        {["all", "tour", "taxi"].map((k) => (
          <Link key={k} href={link(status, k)} className={`rounded-full px-4 py-2 text-sm font-bold capitalize ${kind === k ? "bg-lagoon text-white" : "bg-white"}`}>{k === "all" ? "All types" : k}</Link>
        ))}
      </div>
      <div className="space-y-4">
        {bookings.map((b) => (
          <article key={b.id} className="rounded-3xl bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{b.reference} · {b.kind === "taxi" ? "Taxi" : "Tour"} · received {formatDate(b.created_at)}</p>
                <p className="text-lg font-bold">
                  {b.kind === "taxi"
                    ? `${b.pickup ?? "?"}${b.drop_point ? ` → ${b.drop_point}` : ""}`
                    : b.tour ? <Link href={`/tours/${b.tour.slug}`} className="hover:text-lagoon">{b.tour.title}</Link> : "Tour (removed)"}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">{formatDate(b.travel_date)}{b.return_date && ` – ${formatDate(b.return_date)}`}</span>
                  {` · ${b.adults} adult${b.adults > 1 ? "s" : ""}`}{b.children > 0 && `, ${b.children} child${b.children > 1 ? "ren" : ""}`}
                  {b.vehicle && ` · ${b.vehicle}`}{b.hotel_category && ` · ${b.hotel_category}`}
                  {b.kind === "tour" && b.pickup && ` · Pickup: ${b.pickup}`}
                </p>
                <p className="text-sm text-ink-soft">
                  {b.name} · <a href={`tel:${b.phone}`} className="text-lagoon">{b.phone}</a> · <a href={`mailto:${b.email}`} className="text-lagoon">{b.email}</a>
                  {" · "}<a href={waLink(b.phone, `Namaste ${b.name}, this is Shree Yatraa about your booking ${b.reference}.`)} target="_blank" rel="noopener noreferrer" className="font-bold text-[#128C7E]">WhatsApp</a>
                </p>
              </div>
              <StatusBadge status={b.status} />
            </div>
            {b.message && <p className="mt-4 whitespace-pre-line rounded-2xl bg-sand/60 p-4 text-ink-soft">{b.message}</p>}
            <form action={updateBooking} className="mt-4 grid gap-3 border-t border-sand-deep pt-4 md:grid-cols-[10rem_10rem_1fr_auto]">
              <input type="hidden" name="id" value={b.id} />
              <select name="status" defaultValue={b.status} className="field" aria-label="Status">
                {STATUSES.slice(1).map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
              </select>
              <input name="quoted_amount" type="number" min={0} defaultValue={b.quoted_amount ?? ""} placeholder="Quote ₹" className="field" aria-label="Quoted price" />
              <input name="admin_note" defaultValue={b.admin_note ?? ""} placeholder="Note shown to the customer" className="field" aria-label="Note" />
              <button className="btn btn-dark">Save</button>
            </form>
            <div className="mt-3 flex items-center justify-between text-sm text-ink-soft">
              <span>{b.quoted_amount !== null ? `Quoted ${formatPrice(b.quoted_amount)}` : "No price quoted yet"}</span>
              <form action={deleteBooking}>
                <input type="hidden" name="id" value={b.id} />
                <ConfirmButton message={`Delete booking ${b.reference}? This cannot be undone.`} className="font-semibold text-red-700 hover:underline">Delete</ConfirmButton>
              </form>
            </div>
          </article>
        ))}
        {bookings.length === 0 && <p className="rounded-3xl bg-white p-6 text-ink-soft">No bookings here.</p>}
      </div>
    </div>
  );
}
