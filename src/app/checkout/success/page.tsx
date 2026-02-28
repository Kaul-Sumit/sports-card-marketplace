'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  CheckCircle,
  Package,
  ArrowRight,
  Mail,
  Truck,
  Shield,
  Copy,
  Check,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { useCartStore } from '@/store/cart';

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export default function CheckoutSuccessPage() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const [copied, setCopied] = useState(false);

  // Generate a stable order number
  const orderNumber = useMemo(() => {
    const num = Math.floor(100000 + Math.random() * 900000);
    return `CV-${new Date().getFullYear()}-${num}`;
  }, []);

  // Snapshot of items before clearing
  const [orderItems] = useState(() => [...items]);
  const [orderTotal] = useState(() => subtotal());

  // Clear cart after capturing order snapshot
  useEffect(() => {
    if (items.length > 0) {
      clearCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCopyOrder = () => {
    navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Success animation */}
      <div className="text-center mb-10">
        <div className="relative inline-flex items-center justify-center mb-6">
          <div className="absolute w-24 h-24 bg-emerald-500/20 rounded-full animate-ping" />
          <div className="relative w-20 h-20 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-full flex items-center justify-center">
            <CheckCircle size={40} className="text-emerald-400" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Order Confirmed!
        </h1>
        <p className="text-foreground-muted max-w-md mx-auto">
          Thank you for your purchase. Your order has been placed successfully
          and is being processed.
        </p>
      </div>

      {/* Order details card */}
      <div className="bg-card-surface border border-border rounded-2xl overflow-hidden">
        {/* Order number header */}
        <div className="px-6 py-5 border-b border-border bg-surface/50 flex items-center justify-between">
          <div>
            <p className="text-xs text-foreground-dim uppercase tracking-wider font-medium mb-1">
              Order Number
            </p>
            <p className="text-lg font-bold text-primary font-mono">
              {orderNumber}
            </p>
          </div>
          <button
            onClick={handleCopyOrder}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-foreground-muted hover:text-foreground bg-card-surface border border-border rounded-lg hover:border-border-hover transition-all"
          >
            {copied ? (
              <>
                <Check size={14} className="text-success" />
                Copied
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Items list */}
        {orderItems.length > 0 && (
          <div className="px-6 py-5 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Package size={16} className="text-primary" />
              Items Ordered ({orderItems.length})
            </h3>
            <div className="space-y-3">
              {orderItems.map((item) => (
                <div
                  key={item.cardId}
                  className="flex items-center justify-between gap-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-foreground-dim">
                      Qty: {item.quantity} x {formatPrice(item.price)}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-foreground shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Order total */}
        <div className="px-6 py-5 border-b border-border">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-foreground">Order Total</span>
            <span className="text-2xl font-bold text-primary">
              {formatPrice(orderTotal > 0 ? orderTotal : 0)}
            </span>
          </div>
        </div>

        {/* Next steps */}
        <div className="px-6 py-5 space-y-3">
          <div className="flex items-start gap-3">
            <Mail size={18} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Confirmation Email Sent
              </p>
              <p className="text-xs text-foreground-dim">
                Check your inbox for order details and tracking information.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck size={18} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Ships Within 1-2 Business Days
              </p>
              <p className="text-xs text-foreground-dim">
                Your items will be carefully packaged and shipped with tracking.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Shield size={18} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Buyer Protection Active
              </p>
              <p className="text-xs text-foreground-dim">
                Your purchase is fully covered by our guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Link href="/marketplace" className="flex-1">
          <Button variant="primary" size="lg" fullWidth>
            Continue Shopping
            <ArrowRight size={18} />
          </Button>
        </Link>
        <Link href="/dashboard" className="flex-1">
          <Button variant="secondary" size="lg" fullWidth>
            <Package size={18} />
            View My Orders
          </Button>
        </Link>
      </div>
    </div>
  );
}
