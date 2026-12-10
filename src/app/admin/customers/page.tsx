import { createClient } from "@/lib/supabase/server";
import { setUserRole } from "@/app/actions/admin";
import { getSession } from "@/lib/data";
import { formatDate } from "@/lib/format";
import type { Profile } from "@/lib/types";

export const metadata = { title: "Customers" };

export default async function AdminCustomers() {
  const supabase = (await createClient())!;
  const session = await getSession();
  const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
  const users = (data ?? []) as (Profile & { created_at: string })[];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold">Customers</h1>
        <a download href="/admin/export/customers" className="btn btn-ghost text-ink">Download CSV</a>
      </div>
      <div className="overflow-x-auto rounded-3xl bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-sand-deep text-xs uppercase tracking-wider text-ink-soft">
            <tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Phone</th><th className="p-4">Joined</th><th className="p-4">Role</th></tr>
          </thead>
          <tbody className="divide-y divide-sand-deep">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-4 font-bold">{u.full_name || "—"}</td>
                <td className="p-4">{u.email}</td>
                <td className="p-4">{u.phone || "—"}</td>
                <td className="p-4">{formatDate(u.created_at)}</td>
                <td className="p-4">
                  {u.id === session?.userId ? (
                    <span className="font-semibold capitalize">{u.role} (you)</span>
                  ) : (
                    <form action={setUserRole} className="flex gap-2">
                      <input type="hidden" name="id" value={u.id} />
                      <select name="role" defaultValue={u.role} className="field !w-auto !py-1.5">
                        <option value="customer">Customer</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button className="btn btn-dark !px-3 !py-1.5 text-xs">Save</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
