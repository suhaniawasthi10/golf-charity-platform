"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, Star, ExternalLink, ArrowRight } from "lucide-react";

interface Charity {
  id: string;
  name: string;
  description: string;
  website_url: string | null;
  is_featured: boolean;
}

export function PublicCharityView({ charities }: { charities: Charity[] }) {
  const [search, setSearch] = useState("");

  const filtered = charities.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  const featured = filtered.filter((c) => c.is_featured);
  const others = filtered.filter((c) => !c.is_featured);

  return (
    <>
      <div className="relative mb-8">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search charities..."
          className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
        />
      </div>

      {featured.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Star size={18} className="text-[#f59e0b] fill-[#f59e0b]" />
            Featured Charities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featured.map((c) => (
              <CharityCard key={c.id} charity={c} />
            ))}
          </div>
        </div>
      )}

      <h2 className="text-lg font-semibold text-white mb-4">
        All Charities <span className="text-sm text-gray-500 font-normal">({others.length})</span>
      </h2>
      {others.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {others.map((c) => (
            <CharityCard key={c.id} charity={c} />
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-center py-8">
          {search ? "No charities match your search" : "No charities available"}
        </p>
      )}

      <div className="text-center mt-10">
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-8 py-3.5 rounded-xl transition-all text-lg"
        >
          Sign Up to Support a Charity <ArrowRight size={18} />
        </Link>
      </div>
    </>
  );
}

function CharityCard({ charity }: { charity: Charity }) {
  return (
    <Link
      href={`/charities/${charity.id}`}
      className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-colors block"
    >
      {charity.is_featured && (
        <span className="inline-block bg-[#f59e0b] text-black text-xs font-bold px-2 py-0.5 rounded-full mb-3">
          FEATURED
        </span>
      )}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#ec4899]/10 flex items-center justify-center flex-shrink-0">
          <Heart size={20} className="text-[#ec4899]" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold">{charity.name}</h3>
          <p className="text-sm text-gray-400 mt-1 line-clamp-3">{charity.description}</p>
          {charity.website_url && (
            <span className="inline-flex items-center gap-1 text-sm text-[#22c55e] mt-2">
              Visit Website <ExternalLink size={12} />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
