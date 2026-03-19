/**
 * HOMEPAGE
 *
 * Server Component — fetches featured charities from DB
 * and passes them to the charity section.
 */

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { PrizesSection } from "@/components/home/prizes-section";
import { CharitySection } from "@/components/home/charity-section";
import { CTASection } from "@/components/home/cta-section";
import { createAdminClient } from "@/lib/supabase/admin";

export default async function HomePage() {
  const supabase = createAdminClient();

  const { data: featuredCharities } = await supabase
    .from("charities")
    .select("id, name, description, image_url")
    .eq("is_featured", true)
    .limit(3);

  return (
    <div className="min-h-screen bg-[#0f1a0f]">
      <Navbar user={null} />
      <HeroSection />
      <HowItWorksSection />
      <PrizesSection />
      <CharitySection featuredCharities={featuredCharities || []} />
      <CTASection />
      <Footer />
    </div>
  );
}
