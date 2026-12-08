"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { toggleWishlist } from "@/app/actions/site";

export function WishlistButton({ tourId, path }: { tourId: string; path: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const supabase = getBrowserClient();
    let active = true;
    (async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (!user) return;
      const { data: row } = await supabase.from("wishlist").select("tour_id").eq("user_id", user.id).eq("tour_id", tourId).maybeSingle();
      if (active) setSaved(Boolean(row));
    })();
    return () => {
      active = false;
    };
  }, [tourId]);
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          const res = await toggleWishlist(tourId, path);
          if ("error" in res && res.error === "login") router.push(`/login?next=${encodeURIComponent(path)}`);
          else if ("saved" in res) setSaved(Boolean(res.saved));
        })
      }
      className="btn btn-ghost w-full text-ink"
    >
      <Heart size={18} className={saved ? "fill-red-500 text-red-500" : ""} />
      {saved ? "Saved to wishlist" : "Add to wishlist"}
    </button>
  );
}
