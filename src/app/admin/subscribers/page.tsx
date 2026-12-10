import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Subscribers" };

export default async function AdminSubscribers() {
  const supabase = (await createClient())!;
  const { data } = await supabase.from("newsletter_subscribers").select("*").order("created_at", { ascending: false });
  const rows = (data ?? []) as { id: string; email: string; created_at: string }[];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold">Newsletter subscribers</h1>
        <a download href="/admin/export/subscribers" className="btn btn-ghost text-ink">Download CSV</a>
      </div>
      <ul className="divide-y divide-sand-deep rounded-3xl bg-white">
        {rows.map((r) => (
          <li key={r.id} className="flex justify-between p-4"><span className="font-semibold">{r.email}</span><span className="text-ink-soft">{formatDate(r.created_at)}</span></li>
        ))}
        {rows.length === 0 && <li className="p-4 text-ink-soft">No subscribers yet.</li>}
      </ul>
    </div>
  );
}
