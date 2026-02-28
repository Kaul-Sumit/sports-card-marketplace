'use client';

import { clsx } from 'clsx';
import {
  Menu,
  X,
  ShoppingCart,
  Shield,
  User,
  ChevronDown,
} from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import SearchBar from '@/components/ui/SearchBar';
import Button from '@/components/ui/Button';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/sell', label: 'Sell Cards' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount] = useState(3); // Demo state
  const [isLoggedIn] = useState(false); // Demo state

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-surface/95 backdrop-blur-xl border-b border-border shadow-lg shadow-black/20'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="relative flex items-center justify-center w-9 h-9 bg-primary/10 rounded-lg border border-primary/30">
              <Shield className="text-primary" size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-foreground">Card</span>
              <span className="text-primary">Vault</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 ml-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-foreground-muted hover:text-foreground rounded-lg hover:bg-card-surface transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Search */}
          <div className="hidden lg:block flex-1 max-w-md mx-6">
            <SearchBar
              placeholder="Search players, sets, brands..."
              onSearch={(q) => console.log('Search:', q)}
            />
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2.5 rounded-lg text-foreground-muted hover:text-foreground hover:bg-card-surface transition-all duration-200"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-5 h-5 bg-primary text-black text-[10px] font-bold rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isLoggedIn ? (
              <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-card-surface transition-colors">
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <User size={16} className="text-primary" />
                </div>
                <ChevronDown size={14} className="text-foreground-dim" />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  Log In
                </Button>
                <Button variant="primary" size="sm">
                  Sign Up
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Right Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/cart"
              className="relative p-2 rounded-lg text-foreground-muted hover:text-foreground transition-colors"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-5 h-5 bg-primary text-black text-[10px] font-bold rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-foreground-muted hover:text-foreground hover:bg-card-surface transition-colors"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={clsx(
            'lg:hidden overflow-hidden transition-all duration-300',
            mobileMenuOpen ? 'max-h-[500px] pb-4' : 'max-h-0'
          )}
        >
          <div className="pt-2 pb-3 space-y-1">
            <SearchBar
              placeholder="Search cards..."
              onSearch={(q) => console.log('Mobile search:', q)}
              className="mb-3"
            />
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-foreground-muted hover:text-foreground rounded-lg hover:bg-card-surface transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-border mt-3 flex gap-2 px-1">
              {isLoggedIn ? (
                <Button variant="secondary" size="sm" fullWidth>
                  <User size={16} />
                  My Account
                </Button>
              ) : (
                <>
                  <Button variant="secondary" size="sm" fullWidth>
                    Log In
                  </Button>
                  <Button variant="primary" size="sm" fullWidth>
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
