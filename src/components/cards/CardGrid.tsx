'use client';

import { clsx } from 'clsx';
import CardItem, { CardData } from './CardItem';

interface CardGridProps {
  cards: CardData[];
  className?: string;
  columns?: 3 | 4;
}

export default function CardGrid({ cards, className, columns = 4 }: CardGridProps) {
  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-card-surface border border-border flex items-center justify-center mb-4">
          <span className="text-3xl">🃏</span>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          No cards found
        </h3>
        <p className="text-sm text-foreground-muted max-w-sm">
          Try adjusting your filters or search query to find what you are
          looking for.
        </p>
      </div>
    );
  }

  return (
    <div
      className={clsx(
        'grid gap-4 sm:gap-5',
        columns === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        className
      )}
    >
      {cards.map((card) => (
        <CardItem key={card.id} card={card} />
      ))}
    </div>
  );
}
