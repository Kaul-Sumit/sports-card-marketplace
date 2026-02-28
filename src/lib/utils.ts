import { clsx } from "clsx";
import type { CardCondition, Sport } from "@/types";

// ---------------------------------------------------------------------------
// className merger (using clsx)
// ---------------------------------------------------------------------------

/**
 * Merge class names, filtering out falsy values.
 * Uses clsx under the hood for conditional class composition.
 */
export function cn(...classes: (string | undefined | false | null)[]): string {
  return clsx(classes);
}

// ---------------------------------------------------------------------------
// Price formatting
// ---------------------------------------------------------------------------

/**
 * Format a numeric price to USD currency string.
 * Example: 1299.5 -> "$1,299.50"
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

// ---------------------------------------------------------------------------
// Date formatting
// ---------------------------------------------------------------------------

/**
 * Format a date to a human-readable string.
 * Example: "Jan 15, 2026"
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

// ---------------------------------------------------------------------------
// ID generation
// ---------------------------------------------------------------------------

/**
 * Generate a UUID-like identifier.
 * Uses crypto.randomUUID when available, falls back to a manual approach.
 */
export function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// ---------------------------------------------------------------------------
// Slugify
// ---------------------------------------------------------------------------

/**
 * Convert text to a URL-friendly slug.
 * Example: "1952 Topps Mickey Mantle #311" -> "1952-topps-mickey-mantle-311"
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/[^\w-]+/g, "") // Remove non-word characters (except hyphens)
    .replace(/--+/g, "-") // Replace multiple hyphens with single
    .replace(/^-+/, "") // Trim leading hyphens
    .replace(/-+$/, ""); // Trim trailing hyphens
}

// ---------------------------------------------------------------------------
// Condition color mapping
// ---------------------------------------------------------------------------

/**
 * Return a Tailwind color class string based on the card condition.
 * Useful for badges, labels, etc.
 */
export function getConditionColor(condition: string): string {
  const colors: Record<string, string> = {
    MINT: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    NEAR_MINT: "bg-green-500/20 text-green-400 border-green-500/30",
    EXCELLENT: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    GOOD: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    FAIR: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    POOR: "bg-red-500/20 text-red-400 border-red-500/30",
  };
  return colors[condition] ?? "bg-gray-500/20 text-gray-400 border-gray-500/30";
}

// ---------------------------------------------------------------------------
// Sport emoji mapping
// ---------------------------------------------------------------------------

/**
 * Return an emoji that represents the given sport/category.
 */
export function getSportEmoji(sport: string): string {
  const emojis: Record<string, string> = {
    BASEBALL: "\u26be",
    BASKETBALL: "\ud83c\udfc0",
    FOOTBALL: "\ud83c\udfc8",
    HOCKEY: "\ud83c\udfd2",
    SOCCER: "\u26bd",
    POKEMON: "\u26a1",
    MAGIC_THE_GATHERING: "\ud83e\uddd9",
    YUGIOH: "\ud83c\udfb4",
    OTHER: "\ud83c\udccf",
  };
  return emojis[sport] ?? "\ud83c\udccf";
}

// ---------------------------------------------------------------------------
// Condition display name
// ---------------------------------------------------------------------------

/**
 * Return a human-readable display name for a condition enum value.
 */
export function getConditionLabel(condition: CardCondition): string {
  const labels: Record<CardCondition, string> = {
    MINT: "Mint",
    NEAR_MINT: "Near Mint",
    EXCELLENT: "Excellent",
    GOOD: "Good",
    FAIR: "Fair",
    POOR: "Poor",
  };
  return labels[condition] ?? condition;
}

/**
 * Return a human-readable display name for a sport enum value.
 */
export function getSportLabel(sport: Sport): string {
  const labels: Record<Sport, string> = {
    BASEBALL: "Baseball",
    BASKETBALL: "Basketball",
    FOOTBALL: "Football",
    HOCKEY: "Hockey",
    SOCCER: "Soccer",
    POKEMON: "Pokemon",
    MAGIC_THE_GATHERING: "Magic: The Gathering",
    YUGIOH: "Yu-Gi-Oh!",
    OTHER: "Other",
  };
  return labels[sport] ?? sport;
}
