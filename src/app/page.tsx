'use client';

import { ArrowRight, Shield, TrendingUp, Lock, Star } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import FeaturedCards from '@/components/cards/FeaturedCards';
import CategorySection from '@/components/cards/CategorySection';
import CardGrid from '@/components/cards/CardGrid';
import type { CardData } from '@/components/cards/CardItem';

const featuredCards: CardData[] = [
  {
    id: '1',
    playerName: 'Michael Jordan',
    year: 1986,
    brand: 'Fleer',
    sport: 'Basketball',
    condition: 'Mint',
    price: 12500,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/f59e0b?text=Jordan+86',
    featured: true,
  },
  {
    id: '2',
    playerName: 'Ken Griffey Jr.',
    year: 1989,
    brand: 'Upper Deck',
    sport: 'Baseball',
    condition: 'Near Mint',
    price: 3200,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/3b82f6?text=Griffey+89',
    featured: true,
  },
  {
    id: '3',
    playerName: 'Tom Brady',
    year: 2000,
    brand: 'Bowman',
    sport: 'Football',
    condition: 'Mint',
    price: 8900,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/22c55e?text=Brady+00',
    featured: true,
  },
  {
    id: '4',
    playerName: 'Charizard',
    year: 1999,
    brand: 'WOTC',
    sport: 'Pokemon',
    condition: 'Near Mint',
    price: 15000,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/f59e0b?text=Charizard+99',
    featured: true,
  },
  {
    id: '5',
    playerName: 'Wayne Gretzky',
    year: 1979,
    brand: 'Topps',
    sport: 'Hockey',
    condition: 'Excellent',
    price: 6800,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/60a5fa?text=Gretzky+79',
    featured: true,
  },
  {
    id: '6',
    playerName: 'Black Lotus',
    year: 1993,
    brand: 'WOTC',
    sport: 'Magic: The Gathering',
    condition: 'Good',
    price: 45000,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/a855f7?text=Black+Lotus',
    featured: true,
  },
];

const recentCards: CardData[] = [
  {
    id: '7',
    playerName: 'Luka Doncic',
    year: 2018,
    brand: 'Panini Prizm',
    sport: 'Basketball',
    condition: 'Mint',
    price: 850,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/f97316?text=Doncic+18',
  },
  {
    id: '8',
    playerName: 'Shohei Ohtani',
    year: 2018,
    brand: 'Topps',
    sport: 'Baseball',
    condition: 'Near Mint',
    price: 1200,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/ef4444?text=Ohtani+18',
  },
  {
    id: '9',
    playerName: 'Patrick Mahomes',
    year: 2017,
    brand: 'Panini Prizm',
    sport: 'Football',
    condition: 'Mint',
    price: 2400,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/22c55e?text=Mahomes+17',
  },
  {
    id: '10',
    playerName: 'Connor McDavid',
    year: 2015,
    brand: 'Upper Deck',
    sport: 'Hockey',
    condition: 'Near Mint',
    price: 680,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/3b82f6?text=McDavid+15',
  },
  {
    id: '11',
    playerName: 'Pikachu VMAX',
    year: 2021,
    brand: 'Pokemon TCG',
    sport: 'Pokemon',
    condition: 'Mint',
    price: 320,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/facc15?text=Pikachu+VMAX',
  },
  {
    id: '12',
    playerName: 'Victor Wembanyama',
    year: 2023,
    brand: 'Panini Prizm',
    sport: 'Basketball',
    condition: 'Mint',
    price: 1800,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/f59e0b?text=Wemby+23',
  },
  {
    id: '13',
    playerName: 'Lionel Messi',
    year: 2004,
    brand: 'Panini',
    sport: 'Soccer',
    condition: 'Excellent',
    price: 5400,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/34d399?text=Messi+04',
  },
  {
    id: '14',
    playerName: 'Blue-Eyes White Dragon',
    year: 2002,
    brand: 'Konami',
    sport: 'Yu-Gi-Oh!',
    condition: 'Near Mint',
    price: 950,
    imageUrl: 'https://placehold.co/400x560/1a1a2e/ec4899?text=Blue-Eyes',
  },
];

const stats = [
  { label: 'Cards Listed', value: '250K+' },
  { label: 'Verified Sellers', value: '12K+' },
  { label: 'Cards Sold', value: '1.2M+' },
  { label: 'Avg. Rating', value: '4.9/5' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="max-w-3xl">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-medium text-primary mb-6">
              <Shield size={14} />
              Trusted by 50,000+ collectors worldwide
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              The Premium{' '}
              <span className="gold-shimmer">Marketplace</span>{' '}
              for Sports &amp; Trading Cards
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-foreground-muted max-w-2xl leading-relaxed">
              Buy, sell, and trade authenticated sports cards and trading cards.
              From vintage treasures to modern hits, CardVault is where
              collectors come to build their legacy.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/marketplace">
                <Button size="lg">
                  Browse Marketplace
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/sell">
                <Button variant="secondary" size="lg">
                  Start Selling
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs text-foreground-dim mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <FeaturedCards cards={featuredCards} title="Featured Premium Cards" />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <CategorySection />
      </section>

      {/* Recent Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Recently Listed
            </h2>
            <p className="text-sm text-foreground-muted mt-1">
              Fresh cards just added by verified sellers
            </p>
          </div>
          <Link href="/marketplace">
            <Button variant="secondary" size="sm">
              View All
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
        <CardGrid cards={recentCards} />
      </section>

      {/* How It Works */}
      <section className="border-t border-border bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-sm text-foreground-muted max-w-lg mx-auto">
              Start building your dream collection in three easy steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                icon: <Shield className="text-primary" size={32} />,
                title: 'Browse & Discover',
                description:
                  'Explore thousands of authenticated sports and trading cards. Filter by sport, condition, price, and more to find exactly what you want.',
              },
              {
                step: 2,
                icon: <Lock className="text-primary" size={32} />,
                title: 'Buy with Confidence',
                description:
                  'Secure checkout powered by Stripe with full buyer protection. Every high-value card is verified and authenticated before shipping.',
              },
              {
                step: 3,
                icon: <Star className="text-primary" size={32} />,
                title: 'Collect & Trade',
                description:
                  'Build your portfolio, track value over time, and trade with collectors worldwide. Join a community of 50,000+ passionate collectors.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative text-center p-8 bg-card-surface border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 group card-glow"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary text-black rounded-full flex items-center justify-center text-sm font-bold">
                  {item.step}
                </div>
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              Why Collectors Choose CardVault
            </h2>
            <p className="text-sm text-foreground-muted max-w-lg mx-auto">
              Industry-leading protections and tools designed for serious
              collectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Shield className="text-primary" size={28} />,
                title: 'Verified Authenticity',
                description:
                  'Every high-value card is authenticated and verified. PSA, BGS, and SGC graded cards with certificate validation.',
              },
              {
                icon: <Lock className="text-primary" size={28} />,
                title: 'Buyer Protection',
                description:
                  'Full money-back guarantee on every purchase. If it is not as described, you get a complete refund. No questions asked.',
              },
              {
                icon: <TrendingUp className="text-primary" size={28} />,
                title: 'Market Insights',
                description:
                  'Real-time pricing data and market trends. Track your collection value and make informed buying decisions.',
              },
              {
                icon: <Star className="text-primary" size={28} />,
                title: 'Curated Collections',
                description:
                  'Expert-curated featured collections highlighting the best investment-grade cards across all categories.',
              },
              {
                icon: <Shield className="text-emerald-400" size={28} />,
                title: 'Secure Transactions',
                description:
                  'Enterprise-grade encryption with Stripe. Your payment information is never stored on our servers.',
              },
              {
                icon: <TrendingUp className="text-emerald-400" size={28} />,
                title: 'Low Seller Fees',
                description:
                  'Just 5% seller fee with no listing costs. Keep more of your earnings compared to other marketplaces.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 bg-card-surface border border-border rounded-xl hover:border-border-hover transition-colors duration-200"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Ready to Start Your Collection?
          </h2>
          <p className="text-foreground-muted mb-8 max-w-md mx-auto">
            Join thousands of collectors buying and selling on CardVault. Sign
            up free and start browsing.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg">
              Create Free Account
              <ArrowRight size={18} />
            </Button>
            <Link href="/marketplace">
              <Button variant="secondary" size="lg">
                Browse as Guest
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
