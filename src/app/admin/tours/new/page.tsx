import { createClient } from "@/lib/supabase/server";
import { TourForm } from "@/components/TourForm";

export const metadata = { title: "New tour" };

export default async function NewTour() {
  const supabase = (await createClient())!;
  const { data } = await supabase.from("destinations").select("id, name").order("name");
  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl font-semibold">New tour</h1>
      <TourForm destinations={data ?? []} />
    </div>
  );
}
