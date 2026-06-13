import { notFound } from 'next/navigation';
import { GemstoneDetail } from '@/components/gemstone/GemstoneDetail';
import { getGemstoneBySlug, gemstones } from '@/data/gemstones';
import { createClientIfConfigured } from '@/lib/supabase/server';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return gemstones.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const gemstone = getGemstoneBySlug(slug);
  if (!gemstone) return { title: 'Gemstone Not Found' };

  return {
    title: gemstone.name,
    description: gemstone.description,
  };
}

export default async function GemstoneDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const gemstone = getGemstoneBySlug(slug);

  if (!gemstone) notFound();

  let isLoggedIn = false;
  const supabase = await createClientIfConfigured();
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = !!user;
  }

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <GemstoneDetail gemstone={gemstone} isLoggedIn={isLoggedIn} />
      </div>
    </div>
  );
}
