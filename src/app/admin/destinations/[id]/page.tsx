import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deleteDestination } from "@/app/actions/admin";
import type { Destination } from "@/lib/types";
import { DestinationForm } from "@/components/AdminForms";
import { ConfirmButton } from "@/components/ConfirmButton";

export const metadata = { title: "Edit destination" };

export default async function EditDestination({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = (await createClient())!;
  const { data } = await supabase.from("destinations").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const d = data as Destination;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold">Edit destination</h1>
        <div className="flex gap-3">
          <Link href={`/destinations/${d.slug}`} className="btn btn-ghost text-ink">View live</Link>
          <form action={deleteDestination}>
            <input type="hidden" name="id" value={d.id} />
            <ConfirmButton message="Delete this destination? Its tours will stay but lose their destination." className="btn bg-red-600 text-white hover:bg-red-700">Delete</ConfirmButton>
          </form>
        </div>
      </div>
      <DestinationForm destination={d} />
    </div>
  );
}
