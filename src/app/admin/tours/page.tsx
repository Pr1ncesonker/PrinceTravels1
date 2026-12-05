import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/format";
import type { Tour } from "@/lib/types";

export const metadata = { title: "Manage tours" };

export default async function AdminTours() {
  const supabase = (await createClient())!;
  const { data } = await supabase
    .from("tours")
    .select("*, destination:destinations(name, slug, country)")
    .order("created_at", { ascending: false });
  const tours = (data ?? []) as Tour[];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl font-semibold">Tours</h1>
        <Link href="/admin/tours/new" className="btn btn-primary"><Plus size={18} /> New tour</Link>
      </div>
      <div className="overflow-x-auto rounded-3xl bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-sand-deep text-xs uppercase tracking-wider text-ink-soft">
            <tr><th className="p-4">Tour</th><th className="p-4">Destination</th><th className="p-4">Days</th><th className="p-4">Price</th><th className="p-4">Status</th><th className="p-4" /></tr>
          </thead>
          <tbody className="divide-y divide-sand-deep">
            {tours.map((t) => (
              <tr key={t.id}>
                <td className="p-4 font-bold">{t.title}{t.featured && <span className="ml-2 rounded-full bg-saffron/20 px-2 py-0.5 text-xs text-saffron-dark">Featured</span>}</td>
                <td className="p-4">{t.destination?.name ?? "—"}</td>
                <td className="p-4">{t.duration_days}</td>
                <td className="p-4">{formatPrice(t.price)}</td>
                <td className="p-4">{t.published ? "Published" : "Draft"}</td>
                <td className="p-4 text-right"><Link href={`/admin/tours/${t.id}`} className="font-bold text-lagoon">Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
        {tours.length === 0 && <p className="p-6 text-ink-soft">No tours yet.</p>}
      </div>
    </div>
  );
}
