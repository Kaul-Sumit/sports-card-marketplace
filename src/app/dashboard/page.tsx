'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Layers,
  ShoppingBag,
  User,
  TrendingUp,
  Package,
  DollarSign,
  Edit3,
  Trash2,
  Plus,
  Save,
  BarChart3,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import {
  mockCards,
  mockUsers,
  mockDashboardOrders,
  conditionLabels,
  sportLabels,
  formatPrice,
} from '@/lib/mock-data';
import type { CardCondition, Sport, OrderStatus } from '@/types';

// ---------------------------------------------------------------------------
// Tab definitions
// ---------------------------------------------------------------------------

type TabId = 'listings' | 'orders' | 'profile';

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'listings', label: 'My Listings', icon: <Layers size={16} /> },
  { id: 'orders', label: 'My Orders', icon: <ShoppingBag size={16} /> },
  { id: 'profile', label: 'Profile', icon: <User size={16} /> },
];

// ---------------------------------------------------------------------------
// Status badge mapping
// ---------------------------------------------------------------------------

const statusBadgeVariant: Record<OrderStatus, 'warning' | 'info' | 'success' | 'danger' | 'default'> = {
  PENDING: 'warning',
  PAID: 'info',
  SHIPPED: 'info',
  DELIVERED: 'success',
  CANCELLED: 'danger',
};

const statusLabel: Record<OrderStatus, string> = {
  PENDING: 'Pending',
  PAID: 'Paid',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>('listings');
  const demoUser = mockUsers[0];

  // User's listings (first seller's cards)
  const myListings = useMemo(
    () => mockCards.filter((c) => c.sellerId === demoUser.id),
    [demoUser.id]
  );

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: demoUser.name,
    email: demoUser.email,
    bio: demoUser.bio ?? '',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  // Dashboard stats
  const stats = [
    {
      label: 'Total Sales',
      value: formatPrice(mockDashboardOrders.reduce((sum, o) => sum + o.total, 0)),
      icon: <DollarSign size={20} className="text-primary" />,
      color: 'text-primary',
    },
    {
      label: 'Active Listings',
      value: myListings.length.toString(),
      icon: <Layers size={20} className="text-blue-400" />,
      color: 'text-blue-400',
    },
    {
      label: 'Total Orders',
      value: mockDashboardOrders.length.toString(),
      icon: <Package size={20} className="text-emerald-400" />,
      color: 'text-emerald-400',
    },
    {
      label: 'Avg. Price',
      value: formatPrice(
        myListings.length > 0
          ? myListings.reduce((sum, c) => sum + c.price, 0) / myListings.length
          : 0
      ),
      icon: <BarChart3 size={20} className="text-purple-400" />,
      color: 'text-purple-400',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          Dashboard
        </h1>
        <p className="text-foreground-muted">
          Welcome back, {demoUser.name}
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card-surface border border-border rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center">
                {stat.icon}
              </div>
            </div>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-foreground-dim mt-1 uppercase tracking-wider font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1 border-b border-border mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-all duration-200 ${
              activeTab === tab.id
                ? 'text-primary border-primary'
                : 'text-foreground-muted border-transparent hover:text-foreground hover:border-border'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'listings' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">
              My Listings ({myListings.length})
            </h2>
            <Link href="/sell">
              <Button variant="primary" size="sm">
                <Plus size={16} />
                New Listing
              </Button>
            </Link>
          </div>

          {myListings.length === 0 ? (
            <div className="text-center py-16 bg-card-surface border border-border rounded-xl">
              <Layers size={40} className="mx-auto text-foreground-dim mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No listings yet
              </h3>
              <p className="text-sm text-foreground-muted mb-6">
                Start selling by creating your first card listing.
              </p>
              <Link href="/sell">
                <Button variant="primary">Create Listing</Button>
              </Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {myListings.map((card) => {
                const condLabel = conditionLabels[card.condition as CardCondition] ?? card.condition;
                const sportLabel2 = sportLabels[card.sport as Sport] ?? card.sport;
                return (
                  <div
                    key={card.id}
                    className="bg-card-surface border border-border rounded-xl overflow-hidden group"
                  >
                    <Link
                      href={`/cards/${card.id}`}
                      className="block relative aspect-[5/7] bg-background image-zoom"
                    >
                      <Image
                        src={
                          card.imageUrl ??
                          'https://placehold.co/400x560/1a1a2e/ffffff?text=Card'
                        }
                        alt={card.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {card.featured && (
                        <div className="absolute top-3 left-3">
                          <Badge variant="primary" pulse>
                            Featured
                          </Badge>
                        </div>
                      )}
                    </Link>
                    <div className="p-4">
                      <div className="flex items-center gap-1.5 mb-2">
                        <Badge variant="default" size="sm">
                          {condLabel}
                        </Badge>
                        <Badge variant="primary" size="sm">
                          {sportLabel2}
                        </Badge>
                      </div>
                      <h3 className="text-sm font-semibold text-foreground line-clamp-1 mb-1">
                        {card.playerName}
                      </h3>
                      <p className="text-xs text-foreground-dim">
                        {card.year} &middot; {card.brand}
                      </p>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(card.price)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            className="p-1.5 rounded-lg text-foreground-dim hover:text-primary hover:bg-primary/10 transition-all"
                            title="Edit listing"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            className="p-1.5 rounded-lg text-foreground-dim hover:text-danger hover:bg-danger/10 transition-all"
                            title="Delete listing"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'orders' && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-6">
            Order History ({mockDashboardOrders.length})
          </h2>

          {mockDashboardOrders.length === 0 ? (
            <div className="text-center py-16 bg-card-surface border border-border rounded-xl">
              <ShoppingBag size={40} className="mx-auto text-foreground-dim mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No orders yet
              </h3>
              <p className="text-sm text-foreground-muted mb-6">
                Your purchased orders will appear here.
              </p>
              <Link href="/marketplace">
                <Button variant="primary">Browse Marketplace</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Table header - desktop */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 px-5 py-3 text-xs font-semibold text-foreground-dim uppercase tracking-wider">
                <span className="col-span-2">Order</span>
                <span className="col-span-1">Date</span>
                <span className="col-span-5">Items</span>
                <span className="col-span-2 text-right">Total</span>
                <span className="col-span-2 text-right">Status</span>
              </div>

              {mockDashboardOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-card-surface border border-border rounded-xl p-5 md:grid md:grid-cols-12 md:gap-4 md:items-center"
                >
                  {/* Order ID */}
                  <div className="col-span-2 mb-2 md:mb-0">
                    <p className="text-sm font-semibold text-foreground font-mono">
                      {order.id}
                    </p>
                  </div>

                  {/* Date */}
                  <div className="col-span-1 mb-2 md:mb-0">
                    <p className="text-xs text-foreground-muted">{order.date}</p>
                  </div>

                  {/* Items */}
                  <div className="col-span-5 mb-3 md:mb-0">
                    <div className="space-y-1">
                      {order.items.map((item, idx) => (
                        <p key={idx} className="text-sm text-foreground-muted truncate">
                          {item.quantity}x {item.title}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="col-span-2 text-right mb-2 md:mb-0">
                    <span className="text-sm font-bold text-foreground">
                      {formatPrice(order.total)}
                    </span>
                  </div>

                  {/* Status */}
                  <div className="col-span-2 text-right">
                    <Badge
                      variant={statusBadgeVariant[order.status]}
                      size="md"
                    >
                      {statusLabel[order.status]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            Profile Settings
          </h2>

          <form
            onSubmit={handleSaveProfile}
            className="bg-card-surface border border-border rounded-xl p-6 space-y-5"
          >
            {/* Avatar */}
            <div className="flex items-center gap-4 mb-2">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-background border-2 border-border">
                {demoUser.avatarUrl ? (
                  <Image
                    src={demoUser.avatarUrl}
                    alt={demoUser.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User size={24} className="text-foreground-dim" />
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {demoUser.name}
                </p>
                <button
                  type="button"
                  className="text-xs text-primary hover:underline"
                >
                  Change avatar
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm((f) => ({ ...f, name: e.target.value }))
                }
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={profileForm.email}
                onChange={(e) =>
                  setProfileForm((f) => ({ ...f, email: e.target.value }))
                }
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                Bio
              </label>
              <textarea
                value={profileForm.bio}
                onChange={(e) =>
                  setProfileForm((f) => ({ ...f, bio: e.target.value }))
                }
                rows={4}
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all resize-none"
                placeholder="Tell collectors about yourself..."
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" variant="primary">
                <Save size={16} />
                Save Changes
              </Button>
              {profileSaved && (
                <span className="text-sm text-success flex items-center gap-1">
                  <TrendingUp size={14} />
                  Profile updated!
                </span>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
