"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { Star } from "lucide-react";
import { submitReview } from "@/app/actions/booking";
import { getBrowserClient } from "@/lib/supabase/browser";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

export function ReviewForm({ tourId, path }: { tourId?: string; path: string }) {
  const [state, action] = useActionState(submitReview, undefined);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [rating, setRating] = useState(5);

  useEffect(() => {
    getBrowserClient()
      .auth.getSession()
      .then((res: { data: { session: unknown } }) => setSignedIn(Boolean(res.data.session)));
  }, []);

  if (signedIn === null) return null;
  if (!signedIn) {
    return (
      <p className="rounded-2xl bg-sand p-5 text-ink-soft">
        Travelled with us? <Link href={`/login?next=${encodeURIComponent(path)}`} className="font-bold text-lagoon">Sign in</Link> to write a review.
      </p>
    );
  }
  if (state?.success) return <FormMessage state={state} />;

  return (
    <form action={action} className="space-y-4 rounded-3xl border border-sand-deep p-6">
      <h3 className="font-display text-xl font-semibold">Write a review</h3>
      {tourId && <input type="hidden" name="tour_id" value={tourId} />}
      <input type="hidden" name="rating" value={rating} />
      <div className="flex gap-1" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => setRating(n)}
            className="p-0.5"
          >
            <Star size={26} className={n <= rating ? "fill-saffron text-saffron" : "text-ink/25"} />
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="rv-name">Your name</label>
          <input id="rv-name" name="name" className="field" placeholder="As it should appear" />
        </div>
        <div>
          <label className="label" htmlFor="rv-loc">City</label>
          <input id="rv-loc" name="location" className="field" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="rv-quote">Your experience</label>
        <textarea id="rv-quote" name="quote" rows={4} required minLength={10} maxLength={1500} className="field" />
      </div>
      <FormMessage state={state} />
      <SubmitButton className="btn btn-dark" pendingText="Sending…">Submit review</SubmitButton>
    </form>
  );
}
