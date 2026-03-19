/**
 * HOW IT WORKS SECTION
 *
 * Explains the platform flow in 4 simple steps.
 * Uses Framer Motion's "whileInView" — animations trigger when the user
 * scrolls to this section (like intersection observer, but easier).
 */

"use client";

import { motion } from "framer-motion";
import { UserPlus, PenLine, Shuffle, Gift } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Subscribe",
    description: "Choose a monthly or yearly plan. Pick a charity that matters to you — at least 10% of your subscription goes directly to them.",
    color: "from-[#22c55e] to-[#16a34a]",
  },
  {
    icon: PenLine,
    title: "Enter Scores",
    description: "Submit your latest 5 Stableford golf scores (1–45). These become your numbers for the monthly prize draw.",
    color: "from-[#3b82f6] to-[#2563eb]",
  },
  {
    icon: Shuffle,
    title: "Monthly Draw",
    description: "Every month, 5 winning numbers are drawn. Match 3, 4, or all 5 to win from the prize pool.",
    color: "from-[#f59e0b] to-[#d97706]",
  },
  {
    icon: Gift,
    title: "Win & Give",
    description: "Winners get paid after quick verification. Your charity gets funded. Everyone wins.",
    color: "from-[#ec4899] to-[#db2777]",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            How It Works
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Four simple steps to start winning prizes and making a difference
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-colors"
            >
              {/* Step number */}
              <span className="absolute -top-3 -left-3 w-8 h-8 bg-[#22c55e] text-white text-sm font-bold rounded-full flex items-center justify-center">
                {i + 1}
              </span>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}>
                <step.icon size={24} className="text-white" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
