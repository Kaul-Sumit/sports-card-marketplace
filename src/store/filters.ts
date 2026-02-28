import { create } from "zustand";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface FilterState {
  search: string;
  sports: string[];
  condition: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
  brand: string;
  sort: string; // 'price_asc' | 'price_desc' | 'newest' | 'name_asc'
}

interface FilterActions {
  setSearch: (search: string) => void;
  toggleSport: (sport: string) => void;
  setCondition: (condition: string) => void;
  setMinPrice: (price: string) => void;
  setMaxPrice: (price: string) => void;
  setMinYear: (year: string) => void;
  setMaxYear: (year: string) => void;
  setBrand: (brand: string) => void;
  setSort: (sort: string) => void;
  clearFilters: () => void;
  activeFilterCount: () => number;
}

export type FilterStore = FilterState & FilterActions;

// ---------------------------------------------------------------------------
// Defaults (used for initialisation and reset)
// ---------------------------------------------------------------------------

const DEFAULT_FILTERS: FilterState = {
  search: "",
  sports: [],
  condition: "",
  minPrice: "",
  maxPrice: "",
  minYear: "",
  maxYear: "",
  brand: "",
  sort: "newest",
};

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

export const useFilterStore = create<FilterStore>()((set, get) => ({
  // ----- State ------------------------------------------------------------
  ...DEFAULT_FILTERS,

  // ----- Actions ----------------------------------------------------------

  setSearch: (search) => {
    set({ search });
  },

  toggleSport: (sport) => {
    const { sports } = get();
    if (sports.includes(sport)) {
      set({ sports: sports.filter((s) => s !== sport) });
    } else {
      set({ sports: [...sports, sport] });
    }
  },

  setCondition: (condition) => {
    set({ condition });
  },

  setMinPrice: (minPrice) => {
    set({ minPrice });
  },

  setMaxPrice: (maxPrice) => {
    set({ maxPrice });
  },

  setMinYear: (minYear) => {
    set({ minYear });
  },

  setMaxYear: (maxYear) => {
    set({ maxYear });
  },

  setBrand: (brand) => {
    set({ brand });
  },

  setSort: (sort) => {
    set({ sort });
  },

  clearFilters: () => {
    set({ ...DEFAULT_FILTERS });
  },

  // ----- Computed ---------------------------------------------------------

  activeFilterCount: () => {
    const state = get();
    let count = 0;
    if (state.search) count++;
    count += state.sports.length;
    if (state.condition) count++;
    if (state.minPrice) count++;
    if (state.maxPrice) count++;
    if (state.minYear) count++;
    if (state.maxYear) count++;
    if (state.brand) count++;
    // sort is not counted as an "active filter" — it always has a value
    return count;
  },
}));
