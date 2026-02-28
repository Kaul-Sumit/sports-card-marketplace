'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Zap,
  Shield,
  Truck,
  RotateCcw,
  User,
  Calendar,
  Star,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import CardGrid from '@/components/cards/CardGrid';
import {
  mockCards,
  mockUsers,
  conditionLabels,
  conditionBadgeVariant,
  sportLabels,
  sportBadgeVariant,
  formatPrice,
} from '@/lib/mock-data';
import type { CardData } from '@/components/cards/CardItem';
import type { CardCondition, Sport } from '@/types';
import { useCartStore } from '@/store/cart';

// ---------------------------------------------------------------------------
// Map helpers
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
// Page
// ---------------------------------------------------------------------------

export default function CardDetailPage() {
  const params = useParams();
  const cardId = params.id as string;
  const [quantity, setQuantity] = useState(1);
  const [imageZoomed, setImageZoomed] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const card = useMemo(() => mockCards.find((c) => c.id === cardId), [cardId]);
  const seller = useMemo(
    () => (card ? mockUsers.find((u) => u.id === card.sellerId) : null),
    [card]
  );

  const relatedCards = useMemo(() => {
    if (!card) return [];
    return mockCards
      .filter((c) => c.sport === card.sport && c.id !== card.id)
      .slice(0, 4)
      .map(toCardData);
  }, [card]);

  if (!card) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-card-surface border border-border flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">?</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Card Not Found</h1>
        <p className="text-foreground-muted mb-6">
          The card you are looking for does not exist or has been removed.
        </p>
        <Link href="/marketplace">
          <Button variant="primary">Back to Marketplace</Button>
        </Link>
      </div>
    );
  }

  const condLabel = conditionLabels[card.condition as CardCondition] ?? card.condition;
  const condVariant = conditionBadgeVariant[card.condition as CardCondition] ?? 'default';
  const sportLabel = sportLabels[card.sport as Sport] ?? card.sport;
  const sportVariant = sportBadgeVariant[card.sport as Sport] ?? 'default';
  const imageUrl = card.imageUrl ?? 'https://placehold.co/400x560/1a1a2e/ffffff?text=Card';

  const handleAddToCart = () => {
    addItem({
      id: `ci-${card.id}`,
      cardId: card.id,
      title: card.title,
      playerName: card.playerName,
      sport: sportLabel,
      price: card.price,
      imageUrl,
      condition: condLabel,
      maxQuantity: card.quantity,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-foreground-muted mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link href="/marketplace" className="hover:text-foreground transition-colors">
          Marketplace
        </Link>
        <ChevronRight size={14} />
        <span className="text-foreground truncate max-w-[200px]">{card.title}</span>
      </nav>

      {/* Main content */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left: Image */}
        <div className="space-y-4">
          <div
            className={`relative aspect-[5/7] bg-card-surface border border-border rounded-2xl overflow-hidden cursor-zoom-in ${
              imageZoomed ? 'cursor-zoom-out' : ''
            }`}
            onClick={() => setImageZoomed(!imageZoomed)}
          >
            {card.featured && (
              <div className="absolute top-4 left-4 z-10">
                <Badge variant="primary" pulse>
                  Featured
                </Badge>
              </div>
            )}
            <Image
              src={imageUrl}
              alt={card.title}
              fill
              className={`object-cover transition-transform duration-500 ${
                imageZoomed ? 'scale-150' : 'scale-100'
              }`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <p className="text-xs text-foreground-dim text-center">
            Click image to zoom in/out
          </p>
        </div>

        {/* Right: Info */}
        <div className="space-y-6">
          {/* Badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={condVariant} size="md">
              {condLabel}
            </Badge>
            <Badge variant={sportVariant} size="md">
              {sportLabel}
            </Badge>
            {card.quantity <= 3 && card.quantity > 0 && (
              <Badge variant="danger" size="md" pulse>
                Only {card.quantity} left
              </Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
            {card.title}
          </h1>

          {/* Meta info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-card-surface rounded-lg border border-border">
              <p className="text-xs text-foreground-dim mb-0.5">Player / Character</p>
              <p className="text-sm font-semibold text-foreground">{card.playerName}</p>
            </div>
            <div className="p-3 bg-card-surface rounded-lg border border-border">
              <p className="text-xs text-foreground-dim mb-0.5">Year</p>
              <p className="text-sm font-semibold text-foreground">{card.year}</p>
            </div>
            <div className="p-3 bg-card-surface rounded-lg border border-border">
              <p className="text-xs text-foreground-dim mb-0.5">Brand</p>
              <p className="text-sm font-semibold text-foreground">{card.brand}</p>
            </div>
            <div className="p-3 bg-card-surface rounded-lg border border-border">
              <p className="text-xs text-foreground-dim mb-0.5">Condition</p>
              <p className="text-sm font-semibold text-foreground">{condLabel}</p>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 pt-2">
            <span className="text-4xl font-bold text-primary">
              {formatPrice(card.price)}
            </span>
            {card.quantity > 0 && (
              <span className="text-sm text-foreground-dim">
                {card.quantity} available
              </span>
            )}
          </div>

          {/* Description */}
          {card.description && (
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">
                Description
              </h3>
              <p className="text-sm text-foreground-muted leading-relaxed">
                {card.description}
              </p>
            </div>
          )}

          {/* Quantity + Actions */}
          <div className="pt-4 border-t border-border space-y-4">
            {/* Quantity selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">Quantity:</span>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-foreground-muted hover:text-foreground hover:bg-card-surface transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-2 text-sm font-semibold text-foreground min-w-[3rem] text-center border-x border-border">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(card.quantity, quantity + 1))
                  }
                  className="px-3 py-2 text-foreground-muted hover:text-foreground hover:bg-card-surface transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                variant="primary"
                fullWidth
                onClick={handleAddToCart}
              >
                <ShoppingCart size={20} />
                Add to Cart
              </Button>
              <Link href="/cart" className="sm:flex-1">
                <Button size="lg" variant="secondary" fullWidth onClick={handleAddToCart}>
                  <Zap size={20} />
                  Buy Now
                </Button>
              </Link>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-border text-xs text-foreground-dim">
            <div className="flex items-center gap-1.5">
              <Shield size={14} className="text-primary" />
              Buyer Protection
            </div>
            <div className="flex items-center gap-1.5">
              <Truck size={14} className="text-primary" />
              Insured Shipping
            </div>
            <div className="flex items-center gap-1.5">
              <RotateCcw size={14} className="text-primary" />
              30-Day Returns
            </div>
          </div>

          {/* Seller card */}
          {seller && (
            <div className="p-5 bg-card-surface border border-border rounded-xl">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-background border border-border">
                  {seller.avatarUrl ? (
                    <Image
                      src={seller.avatarUrl}
                      alt={seller.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User size={20} className="text-foreground-dim" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-foreground truncate">
                    {seller.name}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-foreground-dim mt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      Member since{' '}
                      {seller.createdAt.toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={12} className="text-primary" />
                      4.9
                    </span>
                  </div>
                </div>
                <Button variant="secondary" size="sm">
                  View Profile
                </Button>
              </div>
              {seller.bio && (
                <p className="text-xs text-foreground-muted mt-3 leading-relaxed">
                  {seller.bio}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Related Cards */}
      {relatedCards.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                Related Cards
              </h2>
              <p className="text-sm text-foreground-muted">
                More {sportLabel} cards you might like
              </p>
            </div>
            <Link href={`/marketplace?sport=${card.sport}`}>
              <Button variant="secondary" size="sm">
                View All {sportLabel}
              </Button>
            </Link>
          </div>
          <CardGrid cards={relatedCards} columns={4} />
        </section>
      )}
    </div>
  );
}
