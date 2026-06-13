'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { GemstoneGrid } from '@/components/gemstone/GemstoneGrid';
import { gemstones, filterGemstones } from '@/data/gemstones';
import { INTENTION_OPTIONS, CHAKRA_OPTIONS, ZODIAC_OPTIONS } from '@/types/quiz';

const colorOptions = Array.from(new Set(gemstones.flatMap((g) => g.colors)));

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [zodiac, setZodiac] = useState('all');
  const [chakra, setChakra] = useState('all');
  const [intention, setIntention] = useState('all');
  const [color, setColor] = useState('all');

  const filtered = useMemo(
    () => filterGemstones(search, zodiac, chakra, intention, color),
    [search, zodiac, chakra, intention, color]
  );

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Gemstone Catalog</h1>
          <p className="mt-3 text-slate-400">
            Explore {gemstones.length} healing crystals and their metaphysical properties.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <Input
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900 border-slate-700 pl-10"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Select value={zodiac} onValueChange={setZodiac}>
              <SelectTrigger className="bg-slate-900 border-slate-700">
                <SelectValue placeholder="Zodiac" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Zodiac Signs</SelectItem>
                {ZODIAC_OPTIONS.map((z) => (
                  <SelectItem key={z.value} value={z.value}>{z.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={chakra} onValueChange={setChakra}>
              <SelectTrigger className="bg-slate-900 border-slate-700">
                <SelectValue placeholder="Chakra" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Chakras</SelectItem>
                {CHAKRA_OPTIONS.map((c) => (
                  <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={intention} onValueChange={setIntention}>
              <SelectTrigger className="bg-slate-900 border-slate-700">
                <SelectValue placeholder="Intention" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Intentions</SelectItem>
                {INTENTION_OPTIONS.map((i) => (
                  <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={color} onValueChange={setColor}>
              <SelectTrigger className="bg-slate-900 border-slate-700">
                <SelectValue placeholder="Color" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Colors</SelectItem>
                {colorOptions.map((c) => (
                  <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-4 text-sm text-slate-500">{filtered.length} gemstone{filtered.length !== 1 ? 's' : ''} found</p>
          <GemstoneGrid gemstones={filtered} />
        </div>
      </div>
    </div>
  );
}
