'use client';

import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useRef } from 'react';
import CardItem, { CardData } from './CardItem';

interface FeaturedCardsProps {
  cards: CardData[];
  title?: string;
  className?: string;
}

export default function FeaturedCards({
  cards,
  title = 'Featured Cards',
  className,
}: FeaturedCardsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (cards.length === 0) return null;

  return (
    <section className={clsx('relative', className)}>
      {/* Section header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/30">
            <Star className="text-primary" size={16} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">{title}</h2>
            <p className="text-xs text-foreground-muted mt-0.5">
              Hand-picked premium cards from verified sellers
            </p>
          </div>
        </div>

        {/* Scroll arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-lg border border-border text-foreground-muted hover:text-foreground hover:border-border-hover hover:bg-card-surface transition-all duration-200"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-lg border border-border text-foreground-muted hover:text-foreground hover:border-border-hover hover:bg-card-surface transition-all duration-200"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Scrollable cards */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 -mx-1 px-1"
      >
        {cards.map((card) => (
          <div key={card.id} className="shrink-0 w-[260px] sm:w-[280px]">
            <CardItem card={{ ...card, featured: true }} />
          </div>
        ))}
      </div>

      {/* Gradient fade edges */}
      <div className="absolute top-16 left-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
      <div className="absolute top-16 right-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
    </section>
  );
}
