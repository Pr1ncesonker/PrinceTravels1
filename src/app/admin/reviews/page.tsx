import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { deleteReview, setReviewApproved } from "@/app/actions/admin";
import { formatDate } from "@/lib/format";
import type { Testimonial } from "@/lib/types";
import { AddReviewForm } from "@/components/AdminForms";
import { ConfirmButton } from "@/components/ConfirmButton";
import { Stars } from "@/components/Stars";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = { title: "Reviews" };

export default async function AdminReviews({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  const { show = "waiting" } = await searchParams;
  const supabase = (await createClient())!;
  let query = supabase.from("testimonials").select("*, tour:tours(title, slug)").order("created_at", { ascending: false });
  if (show === "waiting") query = query.eq("approved", false);
  if (show === "approved") query = query.eq("approved", true);
  const [{ data }, { data: tours }] = await Promise.all([query, supabase.from("tours").select("id, title").order("title")]);
  const reviews = (data ?? []) as Testimonial[];

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl font-semibold">Reviews</h1>
      <div className="flex flex-wrap gap-2">
        {[["waiting", "Waiting for approval"], ["approved", "Live on site"], ["all", "All"]].map(([v, l]) => (
          <Link key={v} href={`/admin/reviews?show=${v}`} className={`rounded-full px-4 py-2 text-sm font-bold ${show === v ? "bg-ink text-white" : "bg-white"}`}>{l}</Link>
        ))}
      </div>
      <div className="space-y-4">
        {reviews.map((r) => (
          <article key={r.id} className="rounded-3xl bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Stars value={r.rating} />
                <p className="mt-2 font-bold">{r.name}{r.location && <span className="font-normal text-ink-soft"> · {r.location}</span>}</p>
                <p className="text-sm text-ink-soft">{r.tour ? r.tour.title : "General review"} · {formatDate(r.created_at)}{r.user_id ? " · from a customer account" : " · added by admin"}</p>
              </div>
              <StatusBadge status={r.approved ? "approved" : "waiting"} />
            </div>
            <p className="mt-3 whitespace-pre-line text-ink">{r.quote}</p>
            <div className="mt-4 flex gap-3">
              <form action={setReviewApproved}>
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="approved" value={r.approved ? "false" : "true"} />
                <button className={`btn !px-4 !py-1.5 text-sm ${r.approved ? "btn-ghost text-ink" : "btn-dark"}`}>{r.approved ? "Hide from site" : "Approve"}</button>
              </form>
              <form action={deleteReview}>
                <input type="hidden" name="id" value={r.id} />
                <ConfirmButton message="Delete this review?" className="btn btn-ghost !px-4 !py-1.5 text-sm text-red-700">Delete</ConfirmButton>
              </form>
            </div>
          </article>
        ))}
        {reviews.length === 0 && <p className="rounded-3xl bg-white p-6 text-ink-soft">Nothing here.</p>}
      </div>
      <AddReviewForm tours={tours ?? []} />
    </div>
  );
}
