/**
 * CTA (CALL TO ACTION) SECTION
 *
 * The final push before the footer. PRD says the subscribe CTA
 * must be "prominent and persuasive."
 */

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#22c55e]/10 via-[#22c55e]/5 to-transparent border border-[#22c55e]/20 rounded-3xl p-12 sm:p-16"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Ready to Play for a Purpose?
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">
          Join GolfGives today. Enter your scores, win prizes, and support a cause you believe in.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="group flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-8 py-4 rounded-xl transition-all text-lg"
          >
            Subscribe Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Monthly and yearly plans available. Cancel anytime.
        </p>
      </motion.div>
    </section>
  );
}
