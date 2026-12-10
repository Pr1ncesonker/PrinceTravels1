import { DestinationForm } from "@/components/AdminForms";

export const metadata = { title: "New destination" };

export default function NewDestination() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl font-semibold">New destination</h1>
      <DestinationForm />
    </div>
  );
}
