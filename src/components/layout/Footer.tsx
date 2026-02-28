'use client';

import { Shield, Mail, Send } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import Button from '@/components/ui/Button';

const aboutLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/pricing', label: 'Seller Fees' },
  { href: '/careers', label: 'Careers' },
  { href: '/press', label: 'Press' },
];

const categoryLinks = [
  { href: '/marketplace?sport=baseball', label: 'Baseball Cards' },
  { href: '/marketplace?sport=basketball', label: 'Basketball Cards' },
  { href: '/marketplace?sport=football', label: 'Football Cards' },
  { href: '/marketplace?sport=hockey', label: 'Hockey Cards' },
  { href: '/marketplace?sport=soccer', label: 'Soccer Cards' },
  { href: '/marketplace?sport=pokemon', label: 'Pokemon' },
  { href: '/marketplace?sport=mtg', label: 'Magic: The Gathering' },
  { href: '/marketplace?sport=yugioh', label: 'Yu-Gi-Oh!' },
];

const supportLinks = [
  { href: '/help', label: 'Help Center' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/shipping', label: 'Shipping Info' },
  { href: '/returns', label: 'Returns & Refunds' },
  { href: '/authentication', label: 'Card Authentication' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* About Column */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              About
            </h3>
            <ul className="space-y-3">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-3">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Stay Updated
            </h3>
            <p className="text-sm text-foreground-muted mb-4">
              Get the latest drops, price alerts, and marketplace news delivered
              to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-dim"
                  size={16}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-card-surface border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all duration-200"
                />
              </div>
              <Button type="submit" variant="primary" size="sm" fullWidth>
                <Send size={14} />
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </Button>
            </form>

            {/* Trust Badges */}
            <div className="mt-6 flex items-center gap-3 text-foreground-dim">
              <div className="flex items-center gap-1.5 text-xs">
                <Shield size={14} className="text-primary" />
                <span>Verified Sellers</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Shield size={14} className="text-success" />
                <span>Buyer Protection</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-7 h-7 bg-primary/10 rounded-md border border-primary/30">
              <Shield className="text-primary" size={14} />
            </div>
            <span className="text-sm font-bold">
              <span className="text-foreground">Card</span>
              <span className="text-primary">Vault</span>
            </span>
          </div>

          <p className="text-xs text-foreground-dim text-center">
            &copy; {new Date().getFullYear()} CardVault. All rights reserved.
            Your trusted marketplace for sports and trading cards.
          </p>

          <div className="flex items-center gap-4 text-foreground-dim">
            <Link href="/terms" className="text-xs hover:text-foreground-muted transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="text-xs hover:text-foreground-muted transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
