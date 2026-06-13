import Link from 'next/link';
import { Gem } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <Gem className="h-16 w-16 text-purple-500 opacity-50" />
      <h1 className="mt-6 text-4xl font-bold text-white">404</h1>
      <p className="mt-3 max-w-md text-slate-400">
        This page seems to have vanished like a crystal in the moonlight. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex gap-4">
        <Button asChild className="bg-purple-700 hover:bg-purple-600">
          <Link href="/">Go Home</Link>
        </Button>
        <Button asChild variant="outline" className="border-slate-700">
          <Link href="/catalog">Browse Catalog</Link>
        </Button>
      </div>
    </div>
  );
}
