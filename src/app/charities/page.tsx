/**
 * CHARITIES PAGE — Works for both public visitors and logged-in users
 *
 * Public visitors: see charities with search/filter + CTA to sign up
 * Logged-in users: see charities + selection/contribution features + sidebar
 *
 * This is a top-level route (not inside (main) or (public)) so it
 * doesn't inherit any layout that requires auth.
 */

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Sidebar } from "@/components/layout/sidebar";
import { CharityList } from "../(main)/charities/charity-list";
import { PublicCharityView } from "./public-charity-view";

export default async function CharitiesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch charities — use admin client for public access
  const adminSupabase = createAdminClient();
  const { data: charities } = await adminSupabase
    .from("charities")
    .select("*")
    .order("is_featured", { ascending: false });

  // LOGGED-IN USER — show full experience with sidebar
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("selected_charity_id, charity_contribution_percent, role, full_name")
      .eq("id", user.id)
      .single();

    return (
      <div className="min-h-screen bg-[#0f1a0f]">
        <Sidebar
          userRole={profile?.role || "subscriber"}
          userName={profile?.full_name || user.email || "User"}
        />
        <main className="md:ml-64 min-h-screen p-4 sm:p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Charities</h1>
              <p className="text-gray-400 mt-1">
                Choose a cause you care about. At least 10% of your subscription goes directly to them.
              </p>
            </div>
            <CharityList
              charities={charities || []}
              selectedCharityId={profile?.selected_charity_id || null}
              contributionPercent={profile?.charity_contribution_percent || 10}
              userId={user.id}
            />
          </div>
        </main>
      </div>
    );
  }

  // PUBLIC VISITOR — show read-only view with navbar/footer
  return (
    <div className="min-h-screen bg-[#0f1a0f] flex flex-col">
      <Navbar user={null} />
      <main className="flex-1 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Our Charities</h1>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Browse the charities supported by GolfGives. Subscribe to choose one and support them with your subscription.
            </p>
          </div>
          <PublicCharityView charities={charities || []} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
