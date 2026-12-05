import type { FormState } from "@/app/actions/auth";

export function FormMessage({ state }: { state: FormState }) {
  if (!state?.error && !state?.success) return null;
  return (
    <p
      role="status"
      className={`rounded-xl px-4 py-3 text-sm font-semibold ${
        state.error ? "bg-red-50 text-red-700" : "bg-lagoon-light text-lagoon"
      }`}
    >
      {state.error ?? state.success}
    </p>
  );
}
