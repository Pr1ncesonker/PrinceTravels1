"use client";

import { useActionState } from "react";
import { updateProfile } from "@/app/actions/site";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

export function ProfileForm({ fullName, phone, email }: { fullName: string; phone: string; email: string }) {
  const [state, action] = useActionState(updateProfile, undefined);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label" htmlFor="p-email">Email</label>
        <input id="p-email" value={email} disabled className="field bg-sand/60 text-ink-soft" />
      </div>
      <div>
        <label className="label" htmlFor="p-name">Full name</label>
        <input id="p-name" name="full_name" defaultValue={fullName} className="field" />
      </div>
      <div>
        <label className="label" htmlFor="p-phone">Phone</label>
        <input id="p-phone" name="phone" defaultValue={phone} className="field" />
      </div>
      <FormMessage state={state} />
      <SubmitButton className="btn btn-dark w-full" pendingText="Saving…">Save profile</SubmitButton>
    </form>
  );
}
