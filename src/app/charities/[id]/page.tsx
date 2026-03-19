/**
 * CHARITY DETAIL PAGE — Works for both public and logged-in users
 */

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Sidebar } from "@/components/layout/sidebar";
import { ArrowLeft, Heart, Calendar, ExternalLink, ArrowRight } from "lucide-react";

export default async function CharityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const adminSupabase = createAdminClient();
  const { data: { user } } = await supabase.auth.getUser();

  const [{ data: charity }, { data: events }] = await Promise.all([
    adminSupabase.from("charities").select("*").eq("id", id).single(),
    adminSupabase.from("charity_events").select("*").eq("charity_id", id).order("event_date", { ascending: true }),
  ]);

  if (!charity) notFound();

  const content = (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/charities"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Charities
      </Link>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-[#ec4899]/10 flex items-center justify-center flex-shrink-0">
            <Heart size={28} className="text-[#ec4899]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">{charity.name}</h1>
              {charity.is_featured && (
                <span className="bg-[#f59e0b] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                  FEATURED
                </span>
              )}
            </div>
            <p className="text-gray-400 mt-2 leading-relaxed">{charity.description}</p>
            {charity.website_url && (
              <a
                href={charity.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#22c55e] hover:underline text-sm mt-3"
              >
                Visit Website <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Calendar size={20} className="text-[#f59e0b]" />
          Upcoming Events
        </h2>
        {events && events.length > 0 ? (
          <div className="space-y-3">
            {events.map((event) => (
              <div key={event.id} className="bg-white/5 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-white font-medium">{event.title}</h3>
                  <span className="text-xs text-[#f59e0b] bg-[#f59e0b]/10 px-2 py-1 rounded-full">
                    {new Date(event.event_date).toLocaleDateString("en-GB", {
                      day: "numeric", month: "short", year: "numeric",
                    })}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mt-1">{event.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm text-center py-4">No upcoming events.</p>
        )}
      </div>

      {!user && (
        <div className="text-center">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            Sign Up to Support This Charity <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );

  // Logged-in: show with sidebar
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, full_name")
      .eq("id", user.id)
      .single();

    return (
      <div className="min-h-screen bg-[#0f1a0f]">
        <Sidebar userRole={profile?.role || "subscriber"} userName={profile?.full_name || user.email || "User"} />
        <main className="md:ml-64 min-h-screen p-4 sm:p-6 lg:p-8">{content}</main>
      </div>
    );
  }

  // Public: show with navbar/footer
  return (
    <div className="min-h-screen bg-[#0f1a0f] flex flex-col">
      <Navbar user={null} />
      <main className="flex-1 pt-24 pb-12 px-4 sm:px-6 lg:px-8">{content}</main>
      <Footer />
    </div>
  );
}
