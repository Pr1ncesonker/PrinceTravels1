import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { setEnquiryStatus } from "@/app/actions/admin";
import { formatDate } from "@/lib/format";
import type { Enquiry } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = { title: "Enquiries" };

const FILTERS = ["all", "new", "contacted", "closed"];

export default async function AdminEnquiries({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status = "all" } = await searchParams;
  const supabase = (await createClient())!;
  let query = supabase.from("enquiries").select("*, tour:tours(title, slug)").order("created_at", { ascending: false });
  if (status !== "all") query = query.eq("status", status);
  const { data } = await query;
  const enquiries = (data ?? []) as Enquiry[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold">Enquiries</h1>
        <a download href="/admin/export/enquiries" className="btn btn-ghost text-ink">Download CSV</a>
      </div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f} href={`/admin/enquiries?status=${f}`} className={`rounded-full px-4 py-2 text-sm font-bold capitalize ${status === f ? "bg-ink text-white" : "bg-white"}`}>
            {f}
          </Link>
        ))}
      </div>
      <div className="space-y-4">
        {enquiries.map((e) => (
          <article key={e.id} className="rounded-3xl bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-lg font-bold">{e.name}</p>
                <p className="text-sm text-ink-soft">
                  <a href={`mailto:${e.email}`} className="text-lagoon">{e.email}</a>
                  {e.phone && <> · <a href={`tel:${e.phone}`}>{e.phone}</a></>}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {e.tour ? <Link href={`/tours/${e.tour.slug}`} className="font-semibold text-ink">{e.tour.title}</Link> : "General enquiry"}
                  {e.travel_date && ` · Travel ${formatDate(e.travel_date)}`}
                  {e.travellers && ` · ${e.travellers} pax`}
                  {` · Received ${formatDate(e.created_at)}`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={e.status} />
                <form action={setEnquiryStatus} className="flex gap-2">
                  <input type="hidden" name="id" value={e.id} />
                  <select name="status" defaultValue={e.status} className="field !w-auto !py-1.5 text-sm">
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button className="btn btn-dark !px-4 !py-1.5 text-sm">Update</button>
                </form>
              </div>
            </div>
            {e.message && <p className="mt-4 whitespace-pre-line rounded-2xl bg-sand/60 p-4 text-ink-soft">{e.message}</p>}
          </article>
        ))}
        {enquiries.length === 0 && <p className="rounded-3xl bg-white p-6 text-ink-soft">No enquiries here.</p>}
      </div>
    </div>
  );
}
