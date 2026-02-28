'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Upload,
  ImageIcon,
  X,
  Info,
  CheckCircle,
  AlertTriangle,
  Tag,
  DollarSign,
  FileText,
  Package,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { CATEGORIES } from '@/types';

// ---------------------------------------------------------------------------
// Condition descriptions
// ---------------------------------------------------------------------------

const conditions = [
  { value: 'MINT', label: 'Mint', desc: 'Flawless card. Perfect corners, edges, surface, and centering.' },
  { value: 'NEAR_MINT', label: 'Near Mint', desc: 'Minor imperfection only visible on close inspection.' },
  { value: 'EXCELLENT', label: 'Excellent', desc: 'Slight rounding of corners, minor surface wear.' },
  { value: 'GOOD', label: 'Good', desc: 'Visible corner wear, light creasing, still presentable.' },
  { value: 'FAIR', label: 'Fair', desc: 'Heavy wear but card structure is intact.' },
  { value: 'POOR', label: 'Poor', desc: 'Significant damage. Priced accordingly.' },
];

const guidelines = [
  {
    icon: <CheckCircle size={16} className="text-success shrink-0" />,
    text: 'Use high-quality, well-lit photos showing the front and back of the card.',
  },
  {
    icon: <CheckCircle size={16} className="text-success shrink-0" />,
    text: 'Be accurate about card condition. Buyers trust honest descriptions.',
  },
  {
    icon: <CheckCircle size={16} className="text-success shrink-0" />,
    text: 'Include the card year, set name, and number in the title for easy discovery.',
  },
  {
    icon: <CheckCircle size={16} className="text-success shrink-0" />,
    text: 'Research market prices before setting your price for a competitive listing.',
  },
  {
    icon: <AlertTriangle size={16} className="text-primary shrink-0" />,
    text: 'Counterfeit cards will result in permanent account suspension.',
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function SellPage() {
  const [form, setForm] = useState({
    title: '',
    playerName: '',
    sport: '',
    brand: '',
    year: '',
    condition: '',
    price: '',
    description: '',
    quantity: '1',
  });
  const [dragOver, setDragOver] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  // Preview data
  const previewPrice = form.price ? parseFloat(form.price) : 0;
  const conditionLabel = conditions.find((c) => c.value === form.condition)?.label ?? 'Condition';
  const sportLabel = CATEGORIES.find((c) => c.value === form.sport)?.label ?? 'Sport';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          Sell a Card
        </h1>
        <p className="text-foreground-muted">
          Create a listing and reach thousands of collectors
        </p>
      </div>

      {submitted && (
        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3">
          <CheckCircle size={20} className="text-emerald-400 shrink-0" />
          <p className="text-sm text-emerald-300">
            Your card has been listed successfully! It will appear in the marketplace shortly.
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form (2 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-8">
          {/* Card Details Section */}
          <div className="bg-card-surface border border-border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <Tag size={18} className="text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Card Details</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Card Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="e.g. 2023 Topps Chrome Shohei Ohtani RC #1"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Player / Character Name *
                </label>
                <input
                  type="text"
                  value={form.playerName}
                  onChange={(e) => updateField('playerName', e.target.value)}
                  placeholder="e.g. Shohei Ohtani"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Sport / Category *
                </label>
                <select
                  value={form.sport}
                  onChange={(e) => updateField('sport', e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Brand *
                </label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => updateField('brand', e.target.value)}
                  placeholder="e.g. Topps, Panini, Upper Deck"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Year *
                </label>
                <input
                  type="number"
                  value={form.year}
                  onChange={(e) => updateField('year', e.target.value)}
                  placeholder="e.g. 2023"
                  min="1900"
                  max="2026"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
                  required
                />
              </div>
            </div>
          </div>

          {/* Condition & Pricing Section */}
          <div className="bg-card-surface border border-border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <DollarSign size={18} className="text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Condition & Pricing</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Condition *
                </label>
                <select
                  value={form.condition}
                  onChange={(e) => updateField('condition', e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="">Select condition</option>
                  {conditions.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label} - {c.desc}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Price (USD) *
                </label>
                <div className="relative">
                  <DollarSign
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-dim"
                  />
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => updateField('price', e.target.value)}
                    placeholder="0.00"
                    min="0.01"
                    step="0.01"
                    className="w-full bg-background border border-border rounded-lg pl-9 pr-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">
                  Quantity
                </label>
                <input
                  type="number"
                  value={form.quantity}
                  onChange={(e) => updateField('quantity', e.target.value)}
                  min="1"
                  max="999"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-card-surface border border-border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <FileText size={18} className="text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Description</h2>
            </div>
            <textarea
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              rows={5}
              placeholder="Describe the card's condition in detail, any notable features, defects, or grading information..."
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 transition-all resize-none"
            />
          </div>

          {/* Images Section */}
          <div className="bg-card-surface border border-border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <ImageIcon size={18} className="text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Images</h2>
            </div>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
              }}
              className={`border-2 border-dashed rounded-xl p-10 text-center transition-all duration-300 ${
                dragOver
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-border-hover'
              }`}
            >
              <Upload
                size={40}
                className={`mx-auto mb-4 ${
                  dragOver ? 'text-primary' : 'text-foreground-dim'
                }`}
              />
              <p className="text-sm font-medium text-foreground mb-1">
                Drag and drop your images here
              </p>
              <p className="text-xs text-foreground-dim mb-4">
                PNG, JPG, or WebP up to 10MB each. Front and back photos recommended.
              </p>
              <Button type="button" variant="secondary" size="sm">
                Browse Files
              </Button>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button type="submit" size="lg" variant="primary" fullWidth>
              <Package size={20} />
              Publish Listing
            </Button>
            <Button type="button" size="lg" variant="secondary" fullWidth>
              Save as Draft
            </Button>
          </div>
        </form>

        {/* Right sidebar: Preview + Guidelines */}
        <div className="space-y-6">
          {/* Live Preview */}
          <div className="bg-card-surface border border-border rounded-xl p-5 sticky top-24">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Info size={16} className="text-primary" />
              Live Preview
            </h3>
            <div className="bg-background border border-border rounded-xl overflow-hidden">
              {/* Preview image placeholder */}
              <div className="relative aspect-[5/7] bg-card-surface flex items-center justify-center">
                <ImageIcon size={48} className="text-foreground-dim/30" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1.5 mb-2.5">
                  {form.condition && (
                    <Badge variant="mint" size="sm">
                      {conditionLabel}
                    </Badge>
                  )}
                  {form.sport && (
                    <Badge variant="primary" size="sm">
                      {sportLabel}
                    </Badge>
                  )}
                </div>
                <h4 className="text-sm font-semibold text-foreground line-clamp-1 mb-0.5">
                  {form.playerName || 'Player Name'}
                </h4>
                <p className="text-xs text-foreground-dim">
                  {form.year || 'Year'} &middot; {form.brand || 'Brand'}
                </p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
                  <span className="text-lg font-bold text-primary">
                    ${previewPrice > 0 ? previewPrice.toFixed(2) : '0.00'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Listing Guidelines */}
          <div className="bg-card-surface border border-border rounded-xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Listing Guidelines
            </h3>
            <div className="space-y-3">
              {guidelines.map((g, i) => (
                <div key={i} className="flex items-start gap-2">
                  {g.icon}
                  <p className="text-xs text-foreground-muted leading-relaxed">
                    {g.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
