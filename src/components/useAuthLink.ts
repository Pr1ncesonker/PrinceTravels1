"use client";

import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";

export type AuthLinkInfo = { href: string; label: string };

const SIGNED_OUT: AuthLinkInfo = { href: "/login", label: "Sign in" };

// Public pages are pre-built and shared by every visitor, so the
// "Sign in / My account / Admin" link is worked out in the browser.
export function useAuthLink(): AuthLinkInfo {
  const [link, setLink] = useState<AuthLinkInfo>(SIGNED_OUT);
  useEffect(() => {
    const supabase = getBrowserClient();
    let active = true;
    async function load() {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (!user) {
        if (active) setLink(SIGNED_OUT);
        return;
      }
      const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
      if (!active) return;
      setLink(profile?.role === "admin" ? { href: "/admin", label: "Admin" } : { href: "/account", label: "My account" });
    }
    load();
    const { data: sub } = supabase.auth.onAuthStateChange(() => load());
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);
  return link;
}
