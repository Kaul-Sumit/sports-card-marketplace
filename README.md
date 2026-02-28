# CardVault - Sports & Trading Card Marketplace

A modern, full-featured online marketplace for buying and selling sports and trading cards. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Live Demo

Run locally in under 60 seconds — no database or API keys required. The app ships with mock data for a complete demo experience.

## Features

### For Buyers
- **Browse & Search** — Filter cards by sport, condition, price range, year, and brand
- **Card Detail Pages** — High-quality card views with seller info, condition grading, and related listings
- **Shopping Cart** — Persistent cart with quantity management (saved to localStorage)
- **Secure Checkout** — Stripe integration for payment processing
- **Order Tracking** — View order history and delivery status

### For Sellers
- **List Cards** — Multi-step listing form with live preview
- **Dashboard** — Manage listings, track sales, and view analytics
- **Seller Profiles** — Build reputation with rating and bio

### Categories Supported
- Baseball, Basketball, Football, Hockey, Soccer
- Pokemon TCG, Magic: The Gathering, Yu-Gi-Oh!

### Platform
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Dark Theme** — Premium dark navy UI with gold accents
- **Real-time Filters** — Client-side filtering and sorting for instant results
- **SEO Optimized** — Proper metadata, semantic HTML, and static generation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State Management | Zustand (with localStorage persistence) |
| Database | PostgreSQL via Prisma ORM |
| Payments | Stripe Checkout |
| Icons | Lucide React |
| Deployment | Vercel |

## Quick Start

### Prerequisites
- Node.js 20+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/sports-card-marketplace.git
cd sports-card-marketplace

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app works immediately with mock data.

### With Database (Optional)

To connect a real PostgreSQL database:

```bash
# Update DATABASE_URL in .env with your PostgreSQL connection string

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed the database
npx prisma db seed
```

### With Stripe (Optional)

```bash
# Add your Stripe keys to .env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Landing page
│   ├── marketplace/        # Browse & search cards
│   ├── cards/[id]/         # Card detail page
│   ├── sell/               # List a card for sale
│   ├── cart/               # Shopping cart
│   ├── checkout/success/   # Order confirmation
│   ├── dashboard/          # Seller dashboard
│   ├── auth/               # Login & Register
│   └── api/                # REST API routes
│       ├── cards/          # CRUD operations
│       ├── cart/           # Cart management
│       ├── checkout/       # Stripe checkout
│       ├── orders/         # Order history
│       └── auth/           # Authentication
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── cards/              # CardGrid, CardItem, CardFilters, FeaturedCards
│   └── ui/                 # Button, Badge, SearchBar, Modal
├── store/                  # Zustand state management
│   ├── cart.ts             # Shopping cart (persisted)
│   ├── auth.ts             # Authentication state
│   └── filters.ts          # Marketplace filters
├── lib/
│   ├── mock-data.ts        # Demo data (24 cards, 3 sellers)
│   ├── db.ts               # Prisma client singleton
│   ├── stripe.ts           # Stripe helpers
│   └── utils.ts            # Formatting, class utilities
├── types/
│   └── index.ts            # TypeScript interfaces
prisma/
├── schema.prisma           # Database schema
└── seed.ts                 # Database seed script
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cards` | List cards (with filters, sorting, pagination) |
| POST | `/api/cards` | Create a new listing |
| GET | `/api/cards/:id` | Get card details |
| PUT | `/api/cards/:id` | Update a listing |
| DELETE | `/api/cards/:id` | Remove a listing |
| GET | `/api/cart` | Get cart contents |
| POST | `/api/cart` | Add item to cart |
| PUT | `/api/cart` | Update cart item quantity |
| DELETE | `/api/cart` | Remove item from cart |
| POST | `/api/checkout` | Create checkout session |
| GET | `/api/orders` | List user's orders |
| POST | `/api/auth/register` | Register new account |
| POST | `/api/auth/login` | Login |

All endpoints return consistent JSON:
```json
{ "data": { ... }, "error": null }
```

## Demo Credentials

The app includes mock data with 3 seller accounts:

| Email | Name |
|-------|------|
| mike@cardkingdom.com | Mike's Card Kingdom |
| sarah@tradervault.com | Sarah's Trader Vault |
| elite@elitecards.com | Elite Cards & Collectibles |

Any password works in demo mode.

## Database Schema

```
User ──< Card (seller has many cards)
User ──< CartItem ──> Card
User ──< Order ──< OrderItem ──> Card
```

5 tables: `users`, `cards`, `cart_items`, `orders`, `order_items`

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Set environment variables in Vercel dashboard:
- `DATABASE_URL` — PostgreSQL connection string (Supabase/Neon recommended)
- `STRIPE_SECRET_KEY` — Stripe secret key
- `STRIPE_PUBLISHABLE_KEY` — Stripe publishable key
- `NEXT_PUBLIC_APP_URL` — Your production URL

### Deploy to Railway

```bash
# Push to GitHub, then connect in Railway dashboard
# Railway auto-detects Next.js and deploys
```

## Roadmap

- [ ] Real-time search with Algolia/Meilisearch
- [ ] Image upload with Cloudinary/S3
- [ ] Email notifications (Resend)
- [ ] Seller ratings and reviews
- [ ] Card grading integration (PSA, BGS)
- [ ] Auction/bidding system
- [ ] Wishlist and price alerts
- [ ] Mobile app (React Native)
- [ ] Admin dashboard
- [ ] Analytics and reporting

## License

MIT
