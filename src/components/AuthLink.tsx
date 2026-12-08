"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";
import { useAuthLink } from "./useAuthLink";

export function AuthLink() {
  const link = useAuthLink();
  return (
    <Link href={link.href} className="flex items-center gap-2 font-semibold text-ink hover:text-lagoon">
      <UserRound size={18} /> {link.label}
    </Link>
  );
}
