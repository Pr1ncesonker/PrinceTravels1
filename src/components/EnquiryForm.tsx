"use client";

import { useActionState } from "react";
import { submitEnquiry } from "@/app/actions/site";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

export function EnquiryForm({
  tourId,
  defaultName = "",
  defaultEmail = "",
  compact = false,
}: {
  tourId?: string;
  defaultName?: string;
  defaultEmail?: string;
  compact?: boolean;
}) {
  const [state, action] = useActionState(submitEnquiry, undefined);
  if (state?.success) return <FormMessage state={state} />;
  return (
    <form action={action} className="space-y-4">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {tourId && <input type="hidden" name="tour_id" value={tourId} />}
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label className="label" htmlFor="enq-name">Full name</label>
          <input id="enq-name" name="name" required defaultValue={defaultName} className="field" />
        </div>
        <div>
          <label className="label" htmlFor="enq-email">Email</label>
          <input id="enq-email" name="email" type="email" required defaultValue={defaultEmail} className="field" />
        </div>
        <div>
          <label className="label" htmlFor="enq-phone">Phone</label>
          <input id="enq-phone" name="phone" type="tel" className="field" />
        </div>
        {tourId ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="enq-date">Travel date</label>
              <input id="enq-date" name="travel_date" type="date" className="field" />
            </div>
            <div>
              <label className="label" htmlFor="enq-trav">Travellers</label>
              <input id="enq-trav" name="travellers" type="number" min={1} max={100} defaultValue={2} className="field" />
            </div>
          </div>
        ) : (
          <div>
            <label className="label" htmlFor="enq-date2">Preferred travel date</label>
            <input id="enq-date2" name="travel_date" type="date" className="field" />
          </div>
        )}
      </div>
      <div>
        <label className="label" htmlFor="enq-msg">Message</label>
        <textarea id="enq-msg" name="message" rows={compact ? 3 : 5} className="field" placeholder="Tell us about your trip…" />
      </div>
      <FormMessage state={state} />
      <SubmitButton className="btn btn-primary w-full" pendingText="Sending…">
        {tourId ? "Send booking enquiry" : "Send message"}
      </SubmitButton>
    </form>
  );
}
