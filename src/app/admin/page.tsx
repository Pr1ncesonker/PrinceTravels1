import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";
import type { Enquiry } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = { title: "Admin dashboard" };

export default async function AdminHome() {
  const supabase = (await createClient())!;
  const count = async (table: string, filter?: [string, string]) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true });
    if (filter) q = q.eq(filter[0], filter[1]);
    const { count } = await q;
    return count ?? 0;
  };
  const [tours, newEnquiries, customers, subscribers, recent] = await Promise.all([
    count("tours"),
    count("enquiries", ["status", "new"]),
    count("profiles"),
    count("newsletter_subscribers"),
    supabase.from("enquiries").select("*, tour:tours(title, slug)").order("created_at", { ascending: false }).limit(6),
  ]);
  const stats = [
    { label: "Tours", value: tours, href: "/admin/tours" },
    { label: "New enquiries", value: newEnquiries, href: "/admin/enquiries?status=new" },
    { label: "Registered users", value: customers, href: "/admin/customers" },
    { label: "Subscribers", value: subscribers, href: "/admin/subscribers" },
  ];
  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-3xl bg-white p-6 transition hover:-translate-y-0.5">
            <p className="text-sm font-bold uppercase tracking-wider text-ink-soft">{s.label}</p>
            <p className="font-display mt-2 text-4xl font-semibold">{s.value}</p>
          </Link>
        ))}
      </div>
      <section className="rounded-3xl bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">Latest enquiries</h2>
          <Link href="/admin/enquiries" className="font-bold text-lagoon">View all</Link>
        </div>
        <ul className="mt-4 divide-y divide-sand-deep">
          {((recent.data ?? []) as Enquiry[]).map((e) => (
            <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-bold">{e.name} <span className="font-normal text-ink-soft">· {e.email}</span></p>
                <p className="text-sm text-ink-soft">{e.tour?.title ?? "General enquiry"} · {formatDate(e.created_at)}</p>
              </div>
              <StatusBadge status={e.status} />
            </li>
          ))}
          {(recent.data ?? []).length === 0 && <li className="py-3 text-ink-soft">No enquiries yet.</li>}
        </ul>
      </section>
    </div>
  );
}
