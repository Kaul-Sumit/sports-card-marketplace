'use client';

import { clsx } from 'clsx';
import { ShoppingCart, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export interface CardData {
  id: string;
  playerName: string;
  year: number;
  brand: string;
  sport: string;
  condition: 'Mint' | 'Near Mint' | 'Excellent' | 'Good' | 'Fair';
  price: number;
  imageUrl: string;
  featured?: boolean;
}

const conditionVariantMap: Record<string, 'mint' | 'near-mint' | 'excellent' | 'good' | 'fair'> = {
  Mint: 'mint',
  'Near Mint': 'near-mint',
  Excellent: 'excellent',
  Good: 'good',
  Fair: 'fair',
};

const sportColorMap: Record<string, 'primary' | 'info' | 'success' | 'warning' | 'danger'> = {
  Baseball: 'danger',
  Basketball: 'warning',
  Football: 'success',
  Hockey: 'info',
  Soccer: 'primary',
  Pokemon: 'warning',
  'Magic: The Gathering': 'info',
  'Yu-Gi-Oh!': 'danger',
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

interface CardItemProps {
  card: CardData;
  className?: string;
}

export default function CardItem({ card, className }: CardItemProps) {
  return (
    <div
      className={clsx(
        'group relative bg-card-surface border border-border rounded-xl overflow-hidden card-glow',
        'transition-all duration-300',
        className
      )}
    >
      {/* Featured badge */}
      {card.featured && (
        <div className="absolute top-3 left-3 z-10">
          <Badge variant="primary" pulse>
            Featured
          </Badge>
        </div>
      )}

      {/* Image */}
      <Link href={`/cards/${card.id}`} className="block image-zoom">
        <div className="relative aspect-[5/7] bg-background">
          <Image
            src={card.imageUrl}
            alt={`${card.playerName} ${card.year} ${card.brand}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center gap-2 px-4 py-2 bg-black/70 rounded-full text-white text-sm font-medium backdrop-blur-sm">
                <Eye size={16} />
                View Details
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Badges */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <Badge variant={conditionVariantMap[card.condition] || 'default'}>
            {card.condition}
          </Badge>
          <Badge variant={sportColorMap[card.sport] || 'default'}>
            {card.sport}
          </Badge>
        </div>

        {/* Player name & details */}
        <Link href={`/cards/${card.id}`} className="block group/link">
          <h3 className="text-sm font-semibold text-foreground group-hover/link:text-primary transition-colors line-clamp-1">
            {card.playerName}
          </h3>
          <p className="text-xs text-foreground-dim mt-0.5">
            {card.year} &middot; {card.brand}
          </p>
        </Link>

        {/* Price & Action */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
          <span className="text-lg font-bold text-primary">
            {formatPrice(card.price)}
          </span>
          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              console.log('Add to cart:', card.id);
            }}
          >
            <ShoppingCart size={14} />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
