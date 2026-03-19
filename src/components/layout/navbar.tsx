/**
 * NAVBAR COMPONENT
 *
 * 'use client' because we need useState for mobile menu toggle
 * and usePathname to highlight the active link.
 *
 * In MERN React: same as a Navbar component, nothing new here.
 */

"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  user: { email: string; full_name?: string } | null;
}

export function Navbar({ user }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = user
    ? [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/scores", label: "Scores" },
        { href: "/draws", label: "Draws" },
        { href: "/charities", label: "Charities" },
      ]
    : [
        { href: "#how-it-works", label: "How It Works" },
        { href: "#charities", label: "Charities" },
        { href: "#prizes", label: "Prizes" },
      ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f1a0f]/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={user ? "/dashboard" : "/"} className="text-xl font-bold text-white">
            Golf<span className="text-[#22c55e]">Gives</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-[#22c55e]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link
                href="/settings"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                {user.full_name || user.email}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="text-sm font-medium bg-[#22c55e] hover:bg-[#16a34a] text-white px-4 py-2 rounded-lg transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white cursor-pointer"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0f1a0f]/95 backdrop-blur-lg border-t border-white/5">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {!user && (
              <div className="pt-3 border-t border-white/10 space-y-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-medium text-gray-300"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-medium bg-[#22c55e] text-white text-center px-4 py-2 rounded-lg"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
