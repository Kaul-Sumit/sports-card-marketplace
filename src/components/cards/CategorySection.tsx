'use client';

import { clsx } from 'clsx';
import {
  Swords,
  Flame,
  Zap,
  Trophy,
  Target,
  Gem,
  Crown,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

interface Category {
  name: string;
  emoji: string;
  slug: string;
  icon: React.ReactNode;
  gradient: string;
  count: number;
}

const categories: Category[] = [
  {
    name: 'Baseball',
    emoji: '\u26BE',
    slug: 'baseball',
    icon: <Trophy size={24} />,
    gradient: 'from-red-500/20 to-red-900/10',
    count: 12450,
  },
  {
    name: 'Basketball',
    emoji: '\uD83C\uDFC0',
    slug: 'basketball',
    icon: <Flame size={24} />,
    gradient: 'from-orange-500/20 to-orange-900/10',
    count: 9820,
  },
  {
    name: 'Football',
    emoji: '\uD83C\uDFC8',
    slug: 'football',
    icon: <Target size={24} />,
    gradient: 'from-green-500/20 to-green-900/10',
    count: 11200,
  },
  {
    name: 'Hockey',
    emoji: '\uD83C\uDFD2',
    slug: 'hockey',
    icon: <Zap size={24} />,
    gradient: 'from-blue-500/20 to-blue-900/10',
    count: 5640,
  },
  {
    name: 'Soccer',
    emoji: '\u26BD',
    slug: 'soccer',
    icon: <Sparkles size={24} />,
    gradient: 'from-emerald-500/20 to-emerald-900/10',
    count: 7300,
  },
  {
    name: 'Pokemon',
    emoji: '\u26A1',
    slug: 'pokemon',
    icon: <Crown size={24} />,
    gradient: 'from-yellow-500/20 to-yellow-900/10',
    count: 15800,
  },
  {
    name: 'Magic: The Gathering',
    emoji: '\u2728',
    slug: 'mtg',
    icon: <Gem size={24} />,
    gradient: 'from-purple-500/20 to-purple-900/10',
    count: 8900,
  },
  {
    name: 'Yu-Gi-Oh!',
    emoji: '\uD83C\uDFB4',
    slug: 'yugioh',
    icon: <Swords size={24} />,
    gradient: 'from-pink-500/20 to-pink-900/10',
    count: 6700,
  },
];

function formatCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toString();
}

interface CategorySectionProps {
  className?: string;
}

export default function CategorySection({ className }: CategorySectionProps) {
  return (
    <section className={clsx(className)}>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Browse by Category
        </h2>
        <p className="text-sm text-foreground-muted max-w-lg mx-auto">
          From vintage sports cards to modern trading card games, find your next
          addition across all major categories.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/marketplace?sport=${category.slug}`}
            className={clsx(
              'group relative overflow-hidden rounded-xl border border-border p-5 sm:p-6',
              'bg-gradient-to-br',
              category.gradient,
              'hover:border-primary/30 transition-all duration-300',
              'card-glow'
            )}
          >
            {/* Background emoji */}
            <span className="absolute -top-2 -right-2 text-5xl sm:text-6xl opacity-10 group-hover:opacity-20 transition-opacity duration-300 select-none">
              {category.emoji}
            </span>

            {/* Icon */}
            <div className="text-foreground-muted group-hover:text-primary transition-colors duration-300 mb-3">
              {category.icon}
            </div>

            {/* Name */}
            <h3 className="text-sm sm:text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-1">
              {category.name}
            </h3>

            {/* Count */}
            <p className="text-xs text-foreground-dim mt-1">
              {formatCount(category.count)} listings
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
