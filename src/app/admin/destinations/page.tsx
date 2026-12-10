import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { Destination } from "@/lib/types";
import { SafeImage } from "@/components/SafeImage";

export const metadata = { title: "Manage destinations" };

export default async function AdminDestinations() {
  const supabase = (await createClient())!;
  const { data } = await supabase.from("destinations").select("*").order("name");
  const items = (data ?? []) as Destination[];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl font-semibold">Destinations</h1>
        <Link href="/admin/destinations/new" className="btn btn-primary"><Plus size={18} /> New destination</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((d) => (
          <Link key={d.id} href={`/admin/destinations/${d.id}`} className="overflow-hidden rounded-3xl bg-white transition hover:-translate-y-0.5">
            <div className="relative aspect-[16/9]"><SafeImage src={d.image_url} alt={d.name} sizes="400px" /></div>
            <div className="p-4">
              <p className="font-bold">{d.name}{d.featured && <span className="ml-2 rounded-full bg-saffron/20 px-2 py-0.5 text-xs text-saffron-dark">Home page</span>}</p>
              <p className="text-sm text-ink-soft">{d.region ?? d.country}</p>
            </div>
          </Link>
        ))}
      </div>
      {items.length === 0 && <p className="rounded-3xl bg-white p-6 text-ink-soft">No destinations yet.</p>}
    </div>
  );
}
