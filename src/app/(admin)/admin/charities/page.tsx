/**
 * ADMIN — CHARITY MANAGEMENT
 * Add, edit, delete charities and manage their content.
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { CharityManager } from "./charity-manager";

export default async function AdminCharitiesPage() {
  const supabase = createAdminClient();

  const { data: charities } = await supabase
    .from("charities")
    .select("*, charity_events(*)")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Charity Management</h1>
        <p className="text-gray-400 mt-1">Add, edit, and manage charities</p>
      </div>

      <CharityManager charities={charities || []} />
    </div>
  );
}
