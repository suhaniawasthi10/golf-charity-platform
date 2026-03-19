import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0a1209] border-t border-white/5 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-white">
              Golf<span className="text-[#22c55e]">Gives</span>
            </h3>
            <p className="text-sm mt-2">
              Play Golf. Win Prizes. Give Back.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/signup" className="hover:text-white transition-colors">Get Started</Link></li>
              <li><Link href="/charities" className="hover:text-white transition-colors">Charities</Link></li>
              <li><Link href="/draws" className="hover:text-white transition-colors">Monthly Draws</Link></li>
            </ul>
          </div>

          {/* How It Works */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">How It Works</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#how-it-works" className="hover:text-white transition-colors">Score Entry</Link></li>
              <li><Link href="#prizes" className="hover:text-white transition-colors">Prize Draws</Link></li>
              <li><Link href="#charities" className="hover:text-white transition-colors">Charity Giving</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} GolfGives. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
