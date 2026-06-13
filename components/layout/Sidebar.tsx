'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { History, LayoutDashboard, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/history', label: 'History', icon: History },
  { href: '/quiz', label: 'New Quiz', icon: Sparkles },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 md:w-56">
      <nav className="flex flex-row gap-2 overflow-x-auto md:flex-col md:gap-1">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap',
              pathname === href
                ? 'bg-purple-900/50 text-amber-400'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
