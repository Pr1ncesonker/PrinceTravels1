"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { createBooking } from "@/app/actions/booking";
import { HOTEL_OPTIONS, VEHICLE_OPTIONS, whatsappLink } from "@/lib/site";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function BookingForm({ kind, tourId, tourTitle }: { kind: "tour" | "taxi"; tourId?: string; tourTitle?: string }) {
  const [state, action] = useActionState(createBooking, undefined);
  const min = todayISO();

  if (state?.reference) {
    const what = tourTitle ? `my booking for ${tourTitle}` : "my taxi booking";
    return (
      <div className="rounded-2xl bg-lagoon-light p-5 text-lagoon">
        <CheckCircle2 size={32} />
        <p className="mt-3 font-display text-2xl font-semibold text-ink">Request received</p>
        <p className="mt-1 text-ink-soft">Your booking reference is</p>
        <p className="font-display text-3xl font-semibold tracking-wide text-ink">{state.reference}</p>
        <p className="mt-3 text-sm text-ink-soft">{state.success}</p>
        <a
          href={whatsappLink(`Hi, this is about ${what}. Reference ${state.reference}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-5 w-full justify-center"
        >
          Send reference on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="kind" value={kind} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {tourId && <input type="hidden" name="tour_id" value={tourId} />}
      <div>
        <label className="label" htmlFor="bk-name">Full name</label>
        <input id="bk-name" name="name" required autoComplete="name" className="field" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label className="label" htmlFor="bk-phone">Phone / WhatsApp</label>
          <input id="bk-phone" name="phone" type="tel" required autoComplete="tel" className="field" placeholder="+91" />
        </div>
        <div>
          <label className="label" htmlFor="bk-email">Email</label>
          <input id="bk-email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label" htmlFor="bk-date">{kind === "taxi" ? "Pickup date" : "Start date"}</label>
          <input id="bk-date" name="travel_date" type="date" min={min} required className="field" />
        </div>
        {kind === "taxi" ? (
          <div>
            <label className="label" htmlFor="bk-return">Return date</label>
            <input id="bk-return" name="return_date" type="date" min={min} className="field" />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label" htmlFor="bk-adults">Adults</label>
              <input id="bk-adults" name="adults" type="number" min={1} max={100} defaultValue={2} className="field" />
            </div>
            <div>
              <label className="label" htmlFor="bk-children">Kids</label>
              <input id="bk-children" name="children" type="number" min={0} max={100} defaultValue={0} className="field" />
            </div>
          </div>
        )}
      </div>
      {kind === "taxi" && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="bk-pickup">Pickup from</label>
              <input id="bk-pickup" name="pickup" required className="field" placeholder="e.g. Haridwar station" />
            </div>
            <div>
              <label className="label" htmlFor="bk-drop">Going to</label>
              <input id="bk-drop" name="drop_point" className="field" placeholder="e.g. Kedarnath" />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="bk-pax">Passengers</label>
            <input id="bk-pax" name="adults" type="number" min={1} max={100} defaultValue={4} className="field" />
          </div>
        </>
      )}
      <div className={kind === "tour" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" : ""}>
        <div>
          <label className="label" htmlFor="bk-vehicle">Vehicle</label>
          <select id="bk-vehicle" name="vehicle" className="field" defaultValue="">
            <option value="">Suggest for me</option>
            {VEHICLE_OPTIONS.map((v) => <option key={v}>{v}</option>)}
          </select>
        </div>
        {kind === "tour" && (
          <div>
            <label className="label" htmlFor="bk-hotel">Hotels</label>
            <select id="bk-hotel" name="hotel_category" className="field" defaultValue="Standard (3-star)">
              {HOTEL_OPTIONS.map((h) => <option key={h}>{h}</option>)}
            </select>
          </div>
        )}
      </div>
      {kind === "tour" && (
        <div>
          <label className="label" htmlFor="bk-pickup-tour">Pickup point</label>
          <input id="bk-pickup-tour" name="pickup" className="field" placeholder="e.g. Haridwar, Rishikesh or Dehradun" />
        </div>
      )}
      <div>
        <label className="label" htmlFor="bk-msg">Anything else?</label>
        <textarea id="bk-msg" name="message" rows={3} className="field" placeholder="Special requests, elderly travellers, helicopter for Kedarnath…" />
      </div>
      <FormMessage state={state} />
      <SubmitButton className="btn btn-dark w-full" pendingText="Sending…">
        {kind === "taxi" ? "Request taxi" : "Request booking"}
      </SubmitButton>
      <p className="text-center text-xs text-ink-soft">No payment now. We confirm the price with you first.</p>
    </form>
  );
}
