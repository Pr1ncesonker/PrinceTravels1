import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { getSession } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";
import type { Enquiry, Tour } from "@/lib/types";
import { signOut } from "@/app/actions/auth";
import { ProfileForm } from "@/components/ProfileForm";
import { StatusBadge } from "@/components/StatusBadge";
import { TourCard } from "@/components/TourCard";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/account");
  const supabase = (await createClient())!;

  const [{ data: enquiries }, { data: wishlist }] = await Promise.all([
    supabase
      .from("enquiries")
      .select("*, tour:tours(title, slug)")
      .eq("user_id", session.userId)
      .order("created_at", { ascending: false }),
    supabase
      .from("wishlist")
      .select("tour:tours(*, destination:destinations(name, slug, country))")
      .eq("user_id", session.userId)
      .order("created_at", { ascending: false }),
  ]);
  const savedTours = ((wishlist ?? []) as unknown as { tour: Tour | null }[]).map((w) => w.tour).filter(Boolean) as Tour[];
  const name = session.profile?.full_name || session.email;

  return (
    <div className="bg-sand/50">
      <div className="container-x py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">My account</p>
            <h1 className="font-display mt-2 text-4xl font-semibold">Namaste, {name}</h1>
          </div>
          <div className="flex gap-3">
            {session.profile?.role === "admin" && (
              <Link href="/admin" className="btn btn-primary"><ShieldCheck size={18} /> Admin panel</Link>
            )}
            <form action={signOut}>
              <button className="btn btn-ghost text-ink"><LogOut size={18} /> Sign out</button>
            </form>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[22rem_1fr]">
          <section className="h-fit rounded-3xl bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">Profile</h2>
            <div className="mt-5">
              <ProfileForm fullName={session.profile?.full_name ?? ""} phone={session.profile?.phone ?? ""} email={session.email} />
            </div>
          </section>

          <div className="space-y-8">
            <section className="rounded-3xl bg-white p-6">
              <h2 className="font-display text-2xl font-semibold">My enquiries</h2>
              {(enquiries ?? []).length === 0 ? (
                <p className="mt-4 text-ink-soft">No enquiries yet. <Link href="/tours" className="font-bold text-lagoon">Find a tour</Link> and send one.</p>
              ) : (
                <ul className="mt-5 divide-y divide-sand-deep">
                  {(enquiries as Enquiry[]).map((e) => (
                    <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                      <div>
                        <p className="font-bold">
                          {e.tour ? <Link href={`/tours/${e.tour.slug}`} className="hover:text-lagoon">{e.tour.title}</Link> : "General enquiry"}
                        </p>
                        <p className="text-sm text-ink-soft">
                          Sent {formatDate(e.created_at)}
                          {e.travel_date && ` · Travel ${formatDate(e.travel_date)}`}
                          {e.travellers && ` · ${e.travellers} travellers`}
                        </p>
                      </div>
                      <StatusBadge status={e.status} />
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold">Saved trips</h2>
              {savedTours.length === 0 ? (
                <p className="mt-4 rounded-3xl bg-white p-6 text-ink-soft">Tap &quot;Add to wishlist&quot; on any tour to save it here.</p>
              ) : (
                <div className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {savedTours.map((t) => <TourCard key={t.id} tour={t} />)}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
