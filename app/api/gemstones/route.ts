import { NextResponse } from 'next/server';
import { gemstones, filterGemstones } from '@/data/gemstones';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') ?? '';
  const zodiac = searchParams.get('zodiac') ?? 'all';
  const chakra = searchParams.get('chakra') ?? 'all';
  const intention = searchParams.get('intention') ?? 'all';
  const color = searchParams.get('color') ?? 'all';

  const filtered = filterGemstones(search, zodiac, chakra, intention, color);

  return NextResponse.json({ gemstones: filtered, total: filtered.length });
}

export async function POST() {
  return NextResponse.json({
    gemstones,
    total: gemstones.length,
  });
}
