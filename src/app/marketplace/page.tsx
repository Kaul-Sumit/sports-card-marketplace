'use client';

import { useState, useMemo } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import CardGrid from '@/components/cards/CardGrid';
import CardFilters, { type FilterState } from '@/components/cards/CardFilters';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { mockCards } from '@/lib/mock-data';
import { conditionLabels, sportLabels } from '@/lib/mock-data';
import type { CardData } from '@/components/cards/CardItem';
import type { CardCondition, Sport } from '@/types';

// ---------------------------------------------------------------------------
// Map DB enums to CardItem display values
// ---------------------------------------------------------------------------

const conditionDisplayMap: Record<string, CardData['condition']> = {
  MINT: 'Mint',
  NEAR_MINT: 'Near Mint',
  EXCELLENT: 'Excellent',
  GOOD: 'Good',
  FAIR: 'Fair',
  POOR: 'Fair',
};

function toCardData(card: (typeof mockCards)[number]): CardData {
  return {
    id: card.id,
    playerName: card.playerName,
    year: card.year,
    brand: card.brand,
    sport: sportLabels[card.sport as Sport] ?? card.sport,
    condition: conditionDisplayMap[card.condition] ?? 'Good',
    price: card.price,
    imageUrl: card.imageUrl ?? 'https://placehold.co/400x560/1a1a2e/ffffff?text=Card',
    featured: card.featured,
  };
}

// ---------------------------------------------------------------------------
// Reverse display labels to DB enum values for filtering
// ---------------------------------------------------------------------------

const displayToSportEnum: Record<string, Sport> = Object.fromEntries(
  Object.entries(sportLabels).map(([k, v]) => [v, k as Sport])
) as Record<string, Sport>;

const displayToConditionEnum: Record<string, CardCondition> = Object.fromEntries(
  Object.entries(conditionLabels).map(([k, v]) => [v, k as CardCondition])
) as Record<string, CardCondition>;

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function MarketplacePage() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    sports: [],
    condition: '',
    priceMin: '',
    priceMax: '',
    yearMin: '',
    yearMax: '',
    brand: '',
    sort: 'newest',
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Derive active filter badges
  const activeFilters = useMemo(() => {
    const tags: { key: string; label: string; clear: () => void }[] = [];
    if (filters.search) {
      tags.push({
        key: 'search',
        label: `"${filters.search}"`,
        clear: () => setFilters((f) => ({ ...f, search: '' })),
      });
    }
    filters.sports.forEach((sport) => {
      tags.push({
        key: `sport-${sport}`,
        label: sport,
        clear: () =>
          setFilters((f) => ({
            ...f,
            sports: f.sports.filter((s) => s !== sport),
          })),
      });
    });
    if (filters.condition) {
      tags.push({
        key: 'condition',
        label: filters.condition,
        clear: () => setFilters((f) => ({ ...f, condition: '' })),
      });
    }
    if (filters.priceMin) {
      tags.push({
        key: 'priceMin',
        label: `Min $${filters.priceMin}`,
        clear: () => setFilters((f) => ({ ...f, priceMin: '' })),
      });
    }
    if (filters.priceMax) {
      tags.push({
        key: 'priceMax',
        label: `Max $${filters.priceMax}`,
        clear: () => setFilters((f) => ({ ...f, priceMax: '' })),
      });
    }
    if (filters.brand) {
      tags.push({
        key: 'brand',
        label: filters.brand,
        clear: () => setFilters((f) => ({ ...f, brand: '' })),
      });
    }
    return tags;
  }, [filters]);

  // Filter and sort mock data
  const filteredCards = useMemo(() => {
    let cards = [...mockCards];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      cards = cards.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.playerName.toLowerCase().includes(q) ||
          c.brand.toLowerCase().includes(q) ||
          (c.description?.toLowerCase().includes(q) ?? false)
      );
    }

    // Sport filter (display labels)
    if (filters.sports.length > 0) {
      const enumValues = filters.sports
        .map((s) => displayToSportEnum[s])
        .filter(Boolean);
      if (enumValues.length > 0) {
        cards = cards.filter((c) => enumValues.includes(c.sport as Sport));
      }
    }

    // Condition filter
    if (filters.condition) {
      const enumVal = displayToConditionEnum[filters.condition];
      if (enumVal) {
        cards = cards.filter((c) => c.condition === enumVal);
      }
    }

    // Price range
    if (filters.priceMin) {
      const min = parseFloat(filters.priceMin);
      if (!isNaN(min)) cards = cards.filter((c) => c.price >= min);
    }
    if (filters.priceMax) {
      const max = parseFloat(filters.priceMax);
      if (!isNaN(max)) cards = cards.filter((c) => c.price <= max);
    }

    // Year range
    if (filters.yearMin) {
      const min = parseInt(filters.yearMin);
      if (!isNaN(min)) cards = cards.filter((c) => c.year >= min);
    }
    if (filters.yearMax) {
      const max = parseInt(filters.yearMax);
      if (!isNaN(max)) cards = cards.filter((c) => c.year <= max);
    }

    // Brand
    if (filters.brand) {
      const b = filters.brand.toLowerCase();
      cards = cards.filter((c) => c.brand.toLowerCase().includes(b));
    }

    // Sort
    switch (filters.sort) {
      case 'price-low':
        cards.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        cards.sort((a, b) => b.price - a.price);
        break;
      case 'name-az':
        cards.sort((a, b) => a.playerName.localeCompare(b.playerName));
        break;
      case 'name-za':
        cards.sort((a, b) => b.playerName.localeCompare(a.playerName));
        break;
      case 'year-new':
        cards.sort((a, b) => b.year - a.year);
        break;
      case 'year-old':
        cards.sort((a, b) => a.year - b.year);
        break;
      case 'newest':
      default:
        cards.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    return cards.map(toCardData);
  }, [filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const clearAllFilters = () => {
    setFilters({
      search: '',
      sports: [],
      condition: '',
      priceMin: '',
      priceMax: '',
      yearMin: '',
      yearMax: '',
      brand: '',
      sort: 'newest',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          Marketplace
        </h1>
        <p className="text-foreground-muted">
          {filteredCards.length} {filteredCards.length === 1 ? 'card' : 'cards'}{' '}
          available
        </p>
      </div>

      {/* Mobile filter toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
        >
          <SlidersHorizontal size={16} />
          Filters
          {activeFilters.length > 0 && (
            <Badge variant="primary" size="sm">
              {activeFilters.length}
            </Badge>
          )}
        </Button>
      </div>

      {/* Active filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs text-foreground-dim font-medium uppercase tracking-wider">
            Active:
          </span>
          {activeFilters.map((tag) => (
            <button
              key={tag.key}
              onClick={tag.clear}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20 rounded-full hover:bg-primary/20 transition-colors"
            >
              {tag.label}
              <X size={12} />
            </button>
          ))}
          <button
            onClick={clearAllFilters}
            className="text-xs text-foreground-muted hover:text-danger transition-colors underline underline-offset-2"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main layout: sidebar + grid */}
      <div className="flex gap-8">
        {/* Sidebar filters */}
        <div
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } lg:block lg:w-72 shrink-0`}
        >
          <div className="sticky top-24">
            <CardFilters
              onFilterChange={handleFilterChange}
              className="lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
            />
          </div>
        </div>

        {/* Card grid */}
        <div className="flex-1 min-w-0">
          <CardGrid cards={filteredCards} columns={3} />
        </div>
      </div>
    </div>
  );
}
