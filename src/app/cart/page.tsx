'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Shield,
  Truck,
  Tag,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useCartStore } from '@/store/cart';

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = useCartStore((s) => s.subtotal);
  const totalItems = useCartStore((s) => s.totalItems);

  const shippingEstimate = useMemo(() => {
    const sub = subtotal();
    return sub > 100 ? 0 : 5.99;
  }, [subtotal]);

  const total = useMemo(() => subtotal() + shippingEstimate, [subtotal, shippingEstimate]);

  // Empty state
  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-24 h-24 rounded-full bg-card-surface border border-border flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={40} className="text-foreground-dim" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Your cart is empty
        </h1>
        <p className="text-foreground-muted mb-8 max-w-md mx-auto">
          Looks like you haven&apos;t added any cards to your cart yet. Browse
          our marketplace to find your next treasure.
        </p>
        <Link href="/marketplace">
          <Button variant="primary" size="lg">
            Browse Marketplace
            <ArrowRight size={18} />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-1">
            Shopping Cart
          </h1>
          <p className="text-foreground-muted">
            {totalItems()} {totalItems() === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-foreground-dim hover:text-danger transition-colors flex items-center gap-1"
        >
          <Trash2 size={14} />
          Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.cardId}
              className="bg-card-surface border border-border rounded-xl p-4 sm:p-5 flex gap-4 sm:gap-5 group"
            >
              {/* Image */}
              <Link href={`/cards/${item.cardId}`} className="shrink-0">
                <div className="relative w-20 h-28 sm:w-24 sm:h-[134px] rounded-lg overflow-hidden bg-background border border-border image-zoom">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={`/cards/${item.cardId}`}
                      className="text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                    >
                      {item.title}
                    </Link>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="default" size="sm">
                        {item.condition}
                      </Badge>
                      <Badge variant="primary" size="sm">
                        {item.sport}
                      </Badge>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.cardId)}
                    className="p-1.5 rounded-lg text-foreground-dim hover:text-danger hover:bg-danger/10 transition-all shrink-0"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Price + Quantity */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-border rounded-lg overflow-hidden">
                    <button
                      onClick={() =>
                        updateQuantity(item.cardId, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="px-2.5 py-1.5 text-foreground-muted hover:text-foreground hover:bg-background transition-colors disabled:opacity-30"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 py-1.5 text-xs font-semibold text-foreground min-w-[2.5rem] text-center border-x border-border">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.cardId, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.maxQuantity}
                      className="px-2.5 py-1.5 text-foreground-muted hover:text-foreground hover:bg-background transition-colors disabled:opacity-30"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Continue shopping */}
          <div className="pt-4">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-primary transition-colors"
            >
              <ArrowRight size={14} className="rotate-180" />
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card-surface border border-border rounded-xl p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-foreground mb-5">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-foreground-muted">
                <span>Subtotal ({totalItems()} items)</span>
                <span className="text-foreground font-medium">
                  {formatPrice(subtotal())}
                </span>
              </div>
              <div className="flex justify-between text-foreground-muted">
                <span className="flex items-center gap-1">
                  <Truck size={14} />
                  Shipping
                </span>
                <span className="text-foreground font-medium">
                  {shippingEstimate === 0 ? (
                    <span className="text-success">Free</span>
                  ) : (
                    formatPrice(shippingEstimate)
                  )}
                </span>
              </div>
              {subtotal() < 100 && (
                <p className="text-xs text-foreground-dim flex items-center gap-1">
                  <Tag size={12} className="text-primary" />
                  Add {formatPrice(100 - subtotal())} more for free shipping
                </p>
              )}
              <div className="pt-3 mt-3 border-t border-border flex justify-between">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-xl font-bold text-primary">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            {/* Checkout button */}
            <div className="mt-6">
              <Link href="/checkout/success">
                <Button variant="primary" size="lg" fullWidth>
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-5 pt-5 border-t border-border space-y-2">
              <div className="flex items-center gap-2 text-xs text-foreground-dim">
                <Shield size={14} className="text-primary shrink-0" />
                Buyer Protection Guarantee
              </div>
              <div className="flex items-center gap-2 text-xs text-foreground-dim">
                <Truck size={14} className="text-primary shrink-0" />
                Insured & Tracked Shipping
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
