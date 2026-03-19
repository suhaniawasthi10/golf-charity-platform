/**
 * MAIN LAYOUT — wraps all authenticated pages (dashboard, scores, draws, etc.)
 *
 * In MERN React, you might have had a <DashboardLayout> component that
 * wrapped your protected routes with a sidebar. Same concept.
 *
 * This is a Server Component — it fetches the user data on the server
 * before rendering. No loading spinners needed!
 *
 * ROUTE GROUPS: The (main) folder name with parentheses means this layout
 * applies to all pages inside it, but "(main)" does NOT appear in the URL.
 * So /dashboard, /scores, /draws all use this layout.
 */

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch the profile to get role and name
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-[#0f1a0f]">
      <Sidebar
        userRole={profile?.role || "subscriber"}
        userName={profile?.full_name || user.email || "User"}
      />

      {/* Main content — pushed right by sidebar width on desktop */}
      <main className="md:ml-64 min-h-screen p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
