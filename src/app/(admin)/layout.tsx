/**
 * ADMIN LAYOUT
 *
 * Wraps all /admin/* pages. Checks that the user has admin role.
 * If not admin, redirects to dashboard.
 *
 * Uses the same sidebar as the main layout but the admin
 * links are visible because role = 'admin'.
 */

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .single();

  // Only admins can access admin pages
  if (profile?.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#0f1a0f]">
      <Sidebar
        userRole="admin"
        userName={profile?.full_name || user.email || "Admin"}
      />
      <main className="md:ml-64 min-h-screen p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
