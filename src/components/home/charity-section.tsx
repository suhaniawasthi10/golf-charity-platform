/**
 * CHARITY SECTION
 *
 * Now shows REAL featured charities from the database
 * alongside the impact features list.
 * PRD says "Featured / spotlight charity section on homepage"
 */

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, HandHeart, Users, TrendingUp, ArrowRight } from "lucide-react";

interface FeaturedCharity {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
}

interface CharitySectionProps {
  featuredCharities: FeaturedCharity[];
}

export function CharitySection({ featuredCharities }: CharitySectionProps) {
  return (
    <section id="charities" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#22c55e]/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Golf That <span className="text-[#22c55e]">Gives Back</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Choose a charity you care about. At least 10% of your subscription goes directly to them — and you can give even more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Left: Features */}
          <div className="space-y-6">
            {[
              {
                icon: Heart,
                title: "Choose Your Cause",
                desc: "Select from our directory of verified charities at signup. Change anytime.",
              },
              {
                icon: HandHeart,
                title: "Automatic Contributions",
                desc: "Minimum 10% of your subscription goes to your chosen charity. Increase it if you want.",
              },
              {
                icon: Users,
                title: "Community Impact",
                desc: "See how much the GolfGives community has raised together.",
              },
              {
                icon: TrendingUp,
                title: "Standalone Donations",
                desc: "Want to give more? Make one-time donations directly to any listed charity.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-[#22c55e]/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={20} className="text-[#22c55e]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Featured Charities from DB */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Heart size={18} className="text-[#ec4899] fill-[#ec4899]" />
              Featured Charities
            </h3>

            {featuredCharities.length > 0 ? (
              featuredCharities.map((charity, i) => (
                <motion.div
                  key={charity.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/[0.07] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#ec4899]/10 flex items-center justify-center flex-shrink-0">
                      <Heart size={18} className="text-[#ec4899]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium">{charity.name}</h4>
                      <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                        {charity.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center">
                <Heart size={32} className="text-[#ec4899] mx-auto mb-3" />
                <p className="text-gray-400 text-sm">
                  Charities coming soon. Join to make a difference.
                </p>
              </div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Link
                href="/charities"
                className="inline-flex items-center gap-1 text-sm text-[#22c55e] hover:underline font-medium mt-2"
              >
                View all charities <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
