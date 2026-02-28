// ---------------------------------------------------------------------------
// Enums (mirroring Prisma enums for use without Prisma client import)
// ---------------------------------------------------------------------------

export type Sport =
  | "BASEBALL"
  | "BASKETBALL"
  | "FOOTBALL"
  | "HOCKEY"
  | "SOCCER"
  | "POKEMON"
  | "MAGIC_THE_GATHERING"
  | "YUGIOH"
  | "OTHER";

export type CardCondition =
  | "MINT"
  | "NEAR_MINT"
  | "EXCELLENT"
  | "GOOD"
  | "FAIR"
  | "POOR";

export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

// ---------------------------------------------------------------------------
// Core models (plain objects — usable without Prisma)
// ---------------------------------------------------------------------------

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  avatarUrl: string | null;
  bio: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Card {
  id: string;
  title: string;
  description: string | null;
  sport: Sport;
  year: number;
  brand: string;
  playerName: string;
  condition: CardCondition;
  price: number; // Decimal serialised as number for frontend use
  imageUrl: string | null;
  quantity: number;
  featured: boolean;
  sellerId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  userId: string;
  cardId: string;
  quantity: number;
  createdAt: Date;
}

export interface Order {
  id: string;
  buyerId: string;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: string;
  stripePaymentId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  orderId: string;
  cardId: string;
  quantity: number;
  priceAtPurchase: number;
}

// ---------------------------------------------------------------------------
// Composite / UI-specific types
// ---------------------------------------------------------------------------

export interface CardWithSeller extends Card {
  seller: Pick<User, "id" | "name" | "avatarUrl">;
}

export interface CartItemWithCard extends CartItem {
  card: Card;
}

export interface OrderWithItems extends Order {
  items: (OrderItem & { card: Card })[];
}

// ---------------------------------------------------------------------------
// Filter & sort helpers
// ---------------------------------------------------------------------------

export interface FilterOptions {
  sport?: Sport | null;
  condition?: CardCondition | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  minYear?: number | null;
  maxYear?: number | null;
  search?: string | null;
  featured?: boolean | null;
  sellerId?: string | null;
}

export type SortField = "price" | "year" | "createdAt" | "playerName" | "title";
export type SortDirection = "asc" | "desc";

export interface SortOption {
  field: SortField;
  direction: SortDirection;
  label: string;
}

export const SORT_OPTIONS: SortOption[] = [
  { field: "createdAt", direction: "desc", label: "Newest First" },
  { field: "createdAt", direction: "asc", label: "Oldest First" },
  { field: "price", direction: "asc", label: "Price: Low to High" },
  { field: "price", direction: "desc", label: "Price: High to Low" },
  { field: "year", direction: "desc", label: "Year: Newest" },
  { field: "year", direction: "asc", label: "Year: Oldest" },
  { field: "playerName", direction: "asc", label: "Player Name: A-Z" },
  { field: "playerName", direction: "desc", label: "Player Name: Z-A" },
];

// ---------------------------------------------------------------------------
// Category helper (for sidebar / nav)
// ---------------------------------------------------------------------------

export interface Category {
  value: Sport;
  label: string;
  icon?: string;
}

export const CATEGORIES: Category[] = [
  { value: "BASEBALL", label: "Baseball" },
  { value: "BASKETBALL", label: "Basketball" },
  { value: "FOOTBALL", label: "Football" },
  { value: "HOCKEY", label: "Hockey" },
  { value: "SOCCER", label: "Soccer" },
  { value: "POKEMON", label: "Pokemon" },
  { value: "MAGIC_THE_GATHERING", label: "Magic: The Gathering" },
  { value: "YUGIOH", label: "Yu-Gi-Oh!" },
  { value: "OTHER", label: "Other" },
];
