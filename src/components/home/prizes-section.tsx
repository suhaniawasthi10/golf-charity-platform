/**
 * PRIZES SECTION
 *
 * Shows the 3 prize tiers from the PRD:
 * 5-match = 40% (jackpot, rolls over)
 * 4-match = 35%
 * 3-match = 25%
 */

"use client";

import { motion } from "framer-motion";
import { Trophy, Star, Zap } from "lucide-react";

const tiers = [
  {
    icon: Trophy,
    match: "5-Number Match",
    share: "40%",
    label: "Jackpot",
    rollover: true,
    description: "Match all 5 numbers to claim the jackpot. If no one wins, it rolls over to next month!",
    highlight: true,
  },
  {
    icon: Star,
    match: "4-Number Match",
    share: "35%",
    label: "Major Prize",
    rollover: false,
    description: "Match 4 of the 5 drawn numbers. Split equally among all 4-match winners.",
    highlight: false,
  },
  {
    icon: Zap,
    match: "3-Number Match",
    share: "25%",
    label: "Prize",
    rollover: false,
    description: "Match 3 of the 5 drawn numbers. Split equally among all 3-match winners.",
    highlight: false,
  },
];

export function PrizesSection() {
  return (
    <section id="prizes" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Prize Pool Breakdown
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            A portion of every subscription feeds the prize pool. Three ways to win every month.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 text-center ${
                tier.highlight
                  ? "bg-gradient-to-b from-[#22c55e]/20 to-transparent border-2 border-[#22c55e]/30"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              {tier.rollover && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f59e0b] text-black text-xs font-bold px-3 py-1 rounded-full">
                  ROLLS OVER
                </span>
              )}

              <tier.icon
                size={40}
                className={`mx-auto mb-4 ${
                  tier.highlight ? "text-[#22c55e]" : "text-gray-400"
                }`}
              />

              <div className="text-4xl font-bold text-white mb-1">
                {tier.share}
              </div>
              <div className="text-sm text-gray-400 mb-1">of Prize Pool</div>
              <div className={`text-lg font-semibold mb-4 ${
                tier.highlight ? "text-[#22c55e]" : "text-white"
              }`}>
                {tier.match}
              </div>

              <p className="text-sm text-gray-400 leading-relaxed">
                {tier.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
