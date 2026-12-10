"use client";

import { useActionState } from "react";
import { subscribe } from "@/app/actions/site";
import { SubmitButton } from "./SubmitButton";

export function NewsletterForm() {
  const [state, action] = useActionState(subscribe, undefined);
  return (
    <form action={action} className="w-full">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" name="email" type="email" required placeholder="Your email address" className="field flex-1 !rounded-full !border-white/20 !bg-white/10 !text-white placeholder:text-white/50" />
        <SubmitButton pendingText="Subscribing…">Subscribe</SubmitButton>
      </div>
      {state && (
        <p className={`mt-2 text-sm ${state.error ? "text-red-300" : "text-saffron"}`}>{state.error ?? state.success}</p>
      )}
    </form>
  );
}
