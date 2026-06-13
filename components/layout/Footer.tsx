import Link from 'next/link';
import { Gem } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-purple-900/30 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-semibold text-white">
              <Gem className="h-5 w-5 text-amber-400" />
              Gemstone Recommendation
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Discover your perfect gemstone through AI-powered personalized recommendations.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/quiz" className="hover:text-amber-400">Take the Quiz</Link></li>
              <li><Link href="/catalog" className="hover:text-amber-400">Gemstone Catalog</Link></li>
              <li><Link href="/dashboard" className="hover:text-amber-400">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Account</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/login" className="hover:text-amber-400">Log in</Link></li>
              <li><Link href="/signup" className="hover:text-amber-400">Sign up</Link></li>
              <li><Link href="/history" className="hover:text-amber-400">History</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Gemstone Recommendation App. MIT License.
        </div>
      </div>
    </footer>
  );
}
