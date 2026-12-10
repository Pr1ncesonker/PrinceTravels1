import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deleteTour } from "@/app/actions/admin";
import type { Tour } from "@/lib/types";
import { TourForm } from "@/components/TourForm";
import { ConfirmButton } from "@/components/ConfirmButton";

export const metadata = { title: "Edit tour" };

export default async function EditTour({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = (await createClient())!;
  const [{ data: tour }, { data: destinations }] = await Promise.all([
    supabase.from("tours").select("*").eq("id", id).maybeSingle(),
    supabase.from("destinations").select("id, name").order("name"),
  ]);
  if (!tour) notFound();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold">Edit tour</h1>
        <div className="flex gap-3">
          <Link href={`/tours/${tour.slug}`} className="btn btn-ghost text-ink">View live</Link>
          <form action={deleteTour}>
            <input type="hidden" name="id" value={tour.id} />
            <ConfirmButton message="Delete this tour? This cannot be undone." className="btn bg-red-600 text-white hover:bg-red-700">Delete</ConfirmButton>
          </form>
        </div>
      </div>
      <TourForm tour={tour as Tour} destinations={destinations ?? []} />
    </div>
  );
}
