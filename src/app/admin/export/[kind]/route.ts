import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const EXPORTS: Record<string, { table: string; select: string; columns: string[] }> = {
  bookings: {
    table: "bookings",
    select: "*, tour:tours(title)",
    columns: ["reference", "status", "kind", "tour", "travel_date", "return_date", "adults", "children", "name", "phone", "email", "vehicle", "hotel_category", "pickup", "drop_point", "quoted_amount", "admin_note", "message", "created_at"],
  },
  enquiries: {
    table: "enquiries",
    select: "*, tour:tours(title)",
    columns: ["status", "tour", "name", "phone", "email", "travel_date", "travellers", "message", "created_at"],
  },
  subscribers: { table: "newsletter_subscribers", select: "*", columns: ["email", "created_at"] },
  customers: { table: "profiles", select: "*", columns: ["full_name", "email", "phone", "role", "created_at"] },
};

function cell(value: unknown) {
  if (value === null || value === undefined) return "";
  let s = typeof value === "object" ? (value as { title?: string }).title ?? "" : String(value);
  // Stop spreadsheet apps from treating text as a formula.
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET(_: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const spec = EXPORTS[kind];
  if (!spec) return new NextResponse("Not found", { status: 404 });
  const supabase = await createClient();
  if (!supabase) return new NextResponse("Not configured", { status: 500 });
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: profile } = user ? await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle() : { data: null };
  if (profile?.role !== "admin") return new NextResponse("Admins only", { status: 403 });

  const { data, error } = await supabase.from(spec.table).select(spec.select).order("created_at", { ascending: false });
  if (error) return new NextResponse(error.message, { status: 500 });
  const rows = (data ?? []) as unknown as Record<string, unknown>[];
  const csv = [spec.columns.join(","), ...rows.map((r) => spec.columns.map((c) => cell(r[c])).join(","))].join("\n");
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="shreeyatraa-${kind}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
