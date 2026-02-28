'use client';

import { clsx } from 'clsx';
import { SlidersHorizontal, RotateCcw, ChevronDown } from 'lucide-react';
import { useState, useCallback } from 'react';
import SearchBar from '@/components/ui/SearchBar';
import Button from '@/components/ui/Button';

export interface FilterState {
  search: string;
  sports: string[];
  condition: string;
  priceMin: string;
  priceMax: string;
  yearMin: string;
  yearMax: string;
  brand: string;
  sort: string;
}

const defaultFilters: FilterState = {
  search: '',
  sports: [],
  condition: '',
  priceMin: '',
  priceMax: '',
  yearMin: '',
  yearMax: '',
  brand: '',
  sort: 'newest',
};

const sportCategories = [
  'Baseball',
  'Basketball',
  'Football',
  'Hockey',
  'Soccer',
  'Pokemon',
  'Magic: The Gathering',
  'Yu-Gi-Oh!',
];

const conditions = ['Mint', 'Near Mint', 'Excellent', 'Good', 'Fair'];

const brands = [
  'Topps',
  'Panini',
  'Upper Deck',
  'Bowman',
  'Fleer',
  'Donruss',
  'Score',
  'Other',
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name-az', label: 'Name: A to Z' },
  { value: 'name-za', label: 'Name: Z to A' },
  { value: 'year-new', label: 'Year: Newest' },
  { value: 'year-old', label: 'Year: Oldest' },
];

interface CardFiltersProps {
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border/50 pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left mb-3"
      >
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
          {title}
        </span>
        <ChevronDown
          size={14}
          className={clsx(
            'text-foreground-dim transition-transform duration-200',
            open && 'rotate-180'
          )}
        />
      </button>
      <div
        className={clsx(
          'overflow-hidden transition-all duration-200',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default function CardFilters({ onFilterChange, className }: CardFiltersProps) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const updateFilter = useCallback(
    (key: keyof FilterState, value: string | string[]) => {
      const updated = { ...filters, [key]: value };
      setFilters(updated);
      onFilterChange(updated);
    },
    [filters, onFilterChange]
  );

  const toggleSport = useCallback(
    (sport: string) => {
      const current = filters.sports;
      const updated = current.includes(sport)
        ? current.filter((s) => s !== sport)
        : [...current, sport];
      updateFilter('sports', updated);
    },
    [filters.sports, updateFilter]
  );

  const handleClearFilters = () => {
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  const hasActiveFilters =
    filters.search ||
    filters.sports.length > 0 ||
    filters.condition ||
    filters.priceMin ||
    filters.priceMax ||
    filters.yearMin ||
    filters.yearMax ||
    filters.brand ||
    filters.sort !== 'newest';

  return (
    <aside
      className={clsx(
        'bg-surface border border-border rounded-xl p-5',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 text-foreground">
          <SlidersHorizontal size={16} />
          <span className="text-sm font-semibold">Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-1 text-xs text-foreground-muted hover:text-primary transition-colors"
          >
            <RotateCcw size={12} />
            Clear
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-5">
        <SearchBar
          compact
          placeholder="Search cards..."
          onChange={(q) => updateFilter('search', q)}
        />
      </div>

      {/* Sort */}
      <FilterSection title="Sort By">
        <select
          value={filters.sort}
          onChange={(e) => updateFilter('sort', e.target.value)}
          className="w-full bg-card-surface border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all appearance-none cursor-pointer"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </FilterSection>

      {/* Sport Categories */}
      <FilterSection title="Sport / Category">
        <div className="space-y-2">
          {sportCategories.map((sport) => (
            <label
              key={sport}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div
                className={clsx(
                  'w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 shrink-0',
                  filters.sports.includes(sport)
                    ? 'bg-primary border-primary'
                    : 'border-border group-hover:border-foreground-dim'
                )}
              >
                {filters.sports.includes(sport) && (
                  <svg
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                    className="text-black"
                  >
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <span className="text-sm text-foreground-muted group-hover:text-foreground transition-colors">
                {sport}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Condition */}
      <FilterSection title="Condition">
        <select
          value={filters.condition}
          onChange={(e) => updateFilter('condition', e.target.value)}
          className="w-full bg-card-surface border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all appearance-none cursor-pointer"
        >
          <option value="">All Conditions</option>
          {conditions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.priceMin}
            onChange={(e) => updateFilter('priceMin', e.target.value)}
            className="w-full bg-card-surface border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
          />
          <span className="text-foreground-dim text-xs shrink-0">to</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.priceMax}
            onChange={(e) => updateFilter('priceMax', e.target.value)}
            className="w-full bg-card-surface border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
          />
        </div>
      </FilterSection>

      {/* Year Range */}
      <FilterSection title="Year" defaultOpen={false}>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="From"
            value={filters.yearMin}
            onChange={(e) => updateFilter('yearMin', e.target.value)}
            className="w-full bg-card-surface border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
          />
          <span className="text-foreground-dim text-xs shrink-0">to</span>
          <input
            type="number"
            placeholder="To"
            value={filters.yearMax}
            onChange={(e) => updateFilter('yearMax', e.target.value)}
            className="w-full bg-card-surface border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
          />
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection title="Brand" defaultOpen={false}>
        <select
          value={filters.brand}
          onChange={(e) => updateFilter('brand', e.target.value)}
          className="w-full bg-card-surface border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all appearance-none cursor-pointer"
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </FilterSection>

      {/* Apply / Clear */}
      {hasActiveFilters && (
        <div className="pt-4 border-t border-border/50">
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            onClick={handleClearFilters}
          >
            <RotateCcw size={14} />
            Clear All Filters
          </Button>
        </div>
      )}
    </aside>
  );
}
