import type {
  User,
  Card,
  CartItem,
  Order,
  OrderItem,
  Category,
  CardWithSeller,
  CartItemWithCard,
  OrderWithItems,
  CardCondition,
  Sport,
  OrderStatus,
} from "@/types";

// ---------------------------------------------------------------------------
// Mock Users (sellers)
// ---------------------------------------------------------------------------

export const mockUsers: User[] = [
  {
    id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    email: "mike.cardking@example.com",
    name: "Mike's Card Kingdom",
    passwordHash: "$2b$10$placeholder_hash_1",
    avatarUrl: "https://placehold.co/100x100/3b82f6/ffffff?text=MK",
    bio: "25+ years collecting and trading sports cards. Specializing in vintage baseball and modern basketball rookies.",
    createdAt: new Date("2024-01-15T10:00:00Z"),
    updatedAt: new Date("2024-01-15T10:00:00Z"),
  },
  {
    id: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    email: "sarah.tradervault@example.com",
    name: "Sarah's Trader Vault",
    passwordHash: "$2b$10$placeholder_hash_2",
    avatarUrl: "https://placehold.co/100x100/8b5cf6/ffffff?text=SV",
    bio: "Pokemon and TCG enthusiast. Graded card specialist. PSA and BGS submissions available.",
    createdAt: new Date("2024-03-22T14:30:00Z"),
    updatedAt: new Date("2024-03-22T14:30:00Z"),
  },
  {
    id: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    email: "jake.elitecards@example.com",
    name: "Elite Cards & Collectibles",
    passwordHash: "$2b$10$placeholder_hash_3",
    avatarUrl: "https://placehold.co/100x100/ef4444/ffffff?text=EC",
    bio: "Full-time card dealer. Football, hockey, and soccer cards. Bulk deals available for shop owners.",
    createdAt: new Date("2024-02-10T09:15:00Z"),
    updatedAt: new Date("2024-02-10T09:15:00Z"),
  },
];

// ---------------------------------------------------------------------------
// Mock Cards (24 cards across all categories)
// ---------------------------------------------------------------------------

const now = new Date("2026-02-01T12:00:00Z");

export const mockCards: Card[] = [
  // ---- BASEBALL (4 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f80",
    title: "1952 Topps Mickey Mantle #311",
    description: "The crown jewel of post-war baseball cards. This iconic rookie card features a young Mickey Mantle in his Yankees uniform. A cornerstone of any serious baseball card collection.",
    sport: "BASEBALL",
    year: 1952,
    brand: "Topps",
    playerName: "Mickey Mantle",
    condition: "GOOD",
    price: 4500.0,
    imageUrl: "https://placehold.co/400x560/1a1a2e/ffffff?text=Mickey+Mantle+1952",
    quantity: 1,
    featured: true,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f81",
    title: "2011 Topps Update Mike Trout RC #US175",
    description: "Mike Trout's flagship rookie card from the 2011 Topps Update series. One of the most sought-after modern baseball cards.",
    sport: "BASEBALL",
    year: 2011,
    brand: "Topps",
    playerName: "Mike Trout",
    condition: "NEAR_MINT",
    price: 850.0,
    imageUrl: "https://placehold.co/400x560/1a1a2e/ffffff?text=Mike+Trout+RC",
    quantity: 2,
    featured: true,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f82",
    title: "2019 Topps Chrome Fernando Tatis Jr. RC #203",
    description: "Fernando Tatis Jr. rookie chrome card. Sharp corners, great centering. A modern classic for any baseball collector.",
    sport: "BASEBALL",
    year: 2019,
    brand: "Topps Chrome",
    playerName: "Fernando Tatis Jr.",
    condition: "MINT",
    price: 120.0,
    imageUrl: "https://placehold.co/400x560/1a1a2e/ffffff?text=Tatis+Jr+RC",
    quantity: 3,
    featured: false,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f83",
    title: "1989 Upper Deck Ken Griffey Jr. RC #1",
    description: "The card that launched Upper Deck. Ken Griffey Jr.'s iconic rookie card remains one of the most recognizable cards in the hobby.",
    sport: "BASEBALL",
    year: 1989,
    brand: "Upper Deck",
    playerName: "Ken Griffey Jr.",
    condition: "EXCELLENT",
    price: 75.0,
    imageUrl: "https://placehold.co/400x560/1a1a2e/ffffff?text=Griffey+Jr+RC",
    quantity: 1,
    featured: false,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },

  // ---- BASKETBALL (4 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f84",
    title: "1986 Fleer Michael Jordan RC #57",
    description: "The most iconic basketball card ever produced. Michael Jordan's Fleer rookie in beautiful condition with vibrant colors and clean edges.",
    sport: "BASKETBALL",
    year: 1986,
    brand: "Fleer",
    playerName: "Michael Jordan",
    condition: "GOOD",
    price: 3200.0,
    imageUrl: "https://placehold.co/400x560/7c2d12/ffffff?text=Michael+Jordan+RC",
    quantity: 1,
    featured: true,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f85",
    title: "2018 Panini Prizm Luka Doncic RC #280",
    description: "Luka Doncic's coveted Prizm rookie card. Base version with razor-sharp corners. A cornerstone of any modern basketball collection.",
    sport: "BASKETBALL",
    year: 2018,
    brand: "Panini Prizm",
    playerName: "Luka Doncic",
    condition: "NEAR_MINT",
    price: 450.0,
    imageUrl: "https://placehold.co/400x560/7c2d12/ffffff?text=Luka+Doncic+RC",
    quantity: 2,
    featured: true,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f86",
    title: "2020 Panini Prizm Anthony Edwards RC #258",
    description: "Anthony Edwards rookie Prizm card. The #1 pick continues to rise in the hobby as he dominates on the court.",
    sport: "BASKETBALL",
    year: 2020,
    brand: "Panini Prizm",
    playerName: "Anthony Edwards",
    condition: "MINT",
    price: 185.0,
    imageUrl: "https://placehold.co/400x560/7c2d12/ffffff?text=Ant+Edwards+RC",
    quantity: 4,
    featured: false,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f87",
    title: "2003 Topps Chrome LeBron James RC #111",
    description: "King James' Topps Chrome rookie card. A must-have for any basketball card collector. Clean refractor surface with excellent eye appeal.",
    sport: "BASKETBALL",
    year: 2003,
    brand: "Topps Chrome",
    playerName: "LeBron James",
    condition: "EXCELLENT",
    price: 2100.0,
    imageUrl: "https://placehold.co/400x560/7c2d12/ffffff?text=LeBron+James+RC",
    quantity: 1,
    featured: true,
    sellerId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    createdAt: now,
    updatedAt: now,
  },

  // ---- FOOTBALL (4 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f88",
    title: "2017 Panini Prizm Patrick Mahomes RC #269",
    description: "Patrick Mahomes II Prizm rookie card. The most valuable modern football card. Already a two-time Super Bowl champion.",
    sport: "FOOTBALL",
    year: 2017,
    brand: "Panini Prizm",
    playerName: "Patrick Mahomes",
    condition: "NEAR_MINT",
    price: 950.0,
    imageUrl: "https://placehold.co/400x560/166534/ffffff?text=Mahomes+RC",
    quantity: 1,
    featured: true,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f89",
    title: "2020 Panini Prizm Justin Herbert RC #325",
    description: "Justin Herbert's Prizm rookie card. The Chargers QB burst onto the scene and this card has been climbing ever since.",
    sport: "FOOTBALL",
    year: 2020,
    brand: "Panini Prizm",
    playerName: "Justin Herbert",
    condition: "MINT",
    price: 95.0,
    imageUrl: "https://placehold.co/400x560/166534/ffffff?text=Herbert+RC",
    quantity: 5,
    featured: false,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a",
    title: "2000 Playoff Contenders Tom Brady RC Auto #144",
    description: "The holy grail of modern football cards. Tom Brady's on-card rookie autograph from Playoff Contenders. Authenticated and verified.",
    sport: "FOOTBALL",
    year: 2000,
    brand: "Playoff Contenders",
    playerName: "Tom Brady",
    condition: "GOOD",
    price: 5000.0,
    imageUrl: "https://placehold.co/400x560/166534/ffffff?text=Tom+Brady+Auto",
    quantity: 1,
    featured: true,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8b",
    title: "2021 Panini Donruss Ja'Marr Chase RC #262",
    description: "Ja'Marr Chase Donruss rated rookie card. The Bengals' electric wide receiver. Great value pickup for football collectors.",
    sport: "FOOTBALL",
    year: 2021,
    brand: "Panini Donruss",
    playerName: "Ja'Marr Chase",
    condition: "NEAR_MINT",
    price: 25.0,
    imageUrl: "https://placehold.co/400x560/166534/ffffff?text=Chase+RC",
    quantity: 8,
    featured: false,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },

  // ---- HOCKEY (2 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8c",
    title: "2015 Upper Deck Young Guns Connor McDavid RC #201",
    description: "Connor McDavid's Upper Deck Young Guns rookie card. The generational talent and face of the NHL. A blue-chip investment card.",
    sport: "HOCKEY",
    year: 2015,
    brand: "Upper Deck",
    playerName: "Connor McDavid",
    condition: "NEAR_MINT",
    price: 380.0,
    imageUrl: "https://placehold.co/400x560/1e3a5f/ffffff?text=McDavid+RC",
    quantity: 1,
    featured: true,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8d",
    title: "1979 O-Pee-Chee Wayne Gretzky RC #18",
    description: "The Great One's rookie card. Wayne Gretzky's O-Pee-Chee RC is one of the most valuable hockey cards in existence.",
    sport: "HOCKEY",
    year: 1979,
    brand: "O-Pee-Chee",
    playerName: "Wayne Gretzky",
    condition: "FAIR",
    price: 1800.0,
    imageUrl: "https://placehold.co/400x560/1e3a5f/ffffff?text=Gretzky+RC",
    quantity: 1,
    featured: false,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },

  // ---- SOCCER (2 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8e",
    title: "2014 Panini Prizm World Cup Kylian Mbappe RC #F-KM",
    description: "Kylian Mbappe's Prizm World Cup card. The French superstar's first major card. Rapidly appreciating in value.",
    sport: "SOCCER",
    year: 2018,
    brand: "Panini Prizm",
    playerName: "Kylian Mbappe",
    condition: "MINT",
    price: 675.0,
    imageUrl: "https://placehold.co/400x560/4a044e/ffffff?text=Mbappe+RC",
    quantity: 1,
    featured: true,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8f",
    title: "2004 Panini Mega Cracks Lionel Messi RC #71",
    description: "Lionel Messi's Mega Cracks rookie card from 2004. Extremely rare Spanish release. One of the most important soccer cards ever made.",
    sport: "SOCCER",
    year: 2004,
    brand: "Panini Mega Cracks",
    playerName: "Lionel Messi",
    condition: "GOOD",
    price: 3500.0,
    imageUrl: "https://placehold.co/400x560/4a044e/ffffff?text=Messi+RC",
    quantity: 1,
    featured: true,
    sellerId: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
    createdAt: now,
    updatedAt: now,
  },

  // ---- POKEMON (4 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa0",
    title: "1999 Pokemon Base Set Charizard Holo #4",
    description: "The most iconic Pokemon card ever printed. First Edition Base Set Charizard holographic. Unlimited print run but still highly desirable.",
    sport: "POKEMON",
    year: 1999,
    brand: "Pokemon TCG",
    playerName: "Charizard",
    condition: "GOOD",
    price: 850.0,
    imageUrl: "https://placehold.co/400x560/b91c1c/ffffff?text=Charizard+Holo",
    quantity: 1,
    featured: true,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa1",
    title: "2023 Pokemon 151 Mew ex SAR #205",
    description: "Mew ex Special Art Rare from the Pokemon 151 set. Stunning full-art illustration. One of the most popular modern Pokemon pulls.",
    sport: "POKEMON",
    year: 2023,
    brand: "Pokemon TCG",
    playerName: "Mew",
    condition: "MINT",
    price: 95.0,
    imageUrl: "https://placehold.co/400x560/b91c1c/ffffff?text=Mew+ex+SAR",
    quantity: 3,
    featured: false,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa2",
    title: "2016 Pokemon Evolutions Charizard Holo #11",
    description: "Charizard holographic from the Evolutions set. A modern reprint homage to the original Base Set artwork. Great entry-level collector card.",
    sport: "POKEMON",
    year: 2016,
    brand: "Pokemon TCG",
    playerName: "Charizard",
    condition: "NEAR_MINT",
    price: 45.0,
    imageUrl: "https://placehold.co/400x560/b91c1c/ffffff?text=Evolutions+Charizard",
    quantity: 6,
    featured: false,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa3",
    title: "1999 Pokemon Base Set Pikachu #58",
    description: "The beloved Pikachu from the original Base Set. Yellow cheeks variant. A nostalgic staple for any Pokemon collector.",
    sport: "POKEMON",
    year: 1999,
    brand: "Pokemon TCG",
    playerName: "Pikachu",
    condition: "EXCELLENT",
    price: 18.0,
    imageUrl: "https://placehold.co/400x560/b91c1c/ffffff?text=Pikachu+Base",
    quantity: 10,
    featured: false,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },

  // ---- MAGIC THE GATHERING (2 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa4",
    title: "1993 MTG Alpha Black Lotus",
    description: "The most legendary Magic: The Gathering card. Alpha edition Black Lotus. The pinnacle of TCG collecting. Authenticated.",
    sport: "MAGIC_THE_GATHERING",
    year: 1993,
    brand: "Wizards of the Coast",
    playerName: "Black Lotus",
    condition: "POOR",
    price: 4800.0,
    imageUrl: "https://placehold.co/400x560/1e1b4b/ffffff?text=Black+Lotus",
    quantity: 1,
    featured: true,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa5",
    title: "2023 MTG Lord of the Rings The One Ring (Serialized)",
    description: "The One Ring serialized card from the Lord of the Rings Universes Beyond set. Extremely limited. A modern grail for MTG collectors.",
    sport: "MAGIC_THE_GATHERING",
    year: 2023,
    brand: "Wizards of the Coast",
    playerName: "The One Ring",
    condition: "MINT",
    price: 1200.0,
    imageUrl: "https://placehold.co/400x560/1e1b4b/ffffff?text=The+One+Ring",
    quantity: 1,
    featured: true,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },

  // ---- YUGIOH (2 cards) ----
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa6",
    title: "2002 Yu-Gi-Oh! Blue-Eyes White Dragon LOB-001",
    description: "Blue-Eyes White Dragon from the Legend of Blue Eyes White Dragon set. Ultra Rare 1st Edition. The most iconic Yu-Gi-Oh! card.",
    sport: "YUGIOH",
    year: 2002,
    brand: "Konami",
    playerName: "Blue-Eyes White Dragon",
    condition: "NEAR_MINT",
    price: 550.0,
    imageUrl: "https://placehold.co/400x560/4338ca/ffffff?text=Blue+Eyes",
    quantity: 1,
    featured: true,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7fa7",
    title: "2002 Yu-Gi-Oh! Dark Magician SDY-006",
    description: "Dark Magician from the Starter Deck Yugi. Ultra Rare. Yugi's signature monster card in great condition.",
    sport: "YUGIOH",
    year: 2002,
    brand: "Konami",
    playerName: "Dark Magician",
    condition: "EXCELLENT",
    price: 35.0,
    imageUrl: "https://placehold.co/400x560/4338ca/ffffff?text=Dark+Magician",
    quantity: 3,
    featured: false,
    sellerId: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    createdAt: now,
    updatedAt: now,
  },
];

// ---------------------------------------------------------------------------
// Mock Categories (for UI rendering)
// ---------------------------------------------------------------------------

export const mockCategories: Category[] = [
  { value: "BASEBALL", label: "Baseball" },
  { value: "BASKETBALL", label: "Basketball" },
  { value: "FOOTBALL", label: "Football" },
  { value: "HOCKEY", label: "Hockey" },
  { value: "SOCCER", label: "Soccer" },
  { value: "POKEMON", label: "Pokemon" },
  { value: "MAGIC_THE_GATHERING", label: "Magic: The Gathering" },
  { value: "YUGIOH", label: "Yu-Gi-Oh!" },
  { value: "OTHER", label: "Other" },
];

// ---------------------------------------------------------------------------
// Mock Cart Items (for demo user: mockUsers[0])
// ---------------------------------------------------------------------------

export const mockCartItems: CartItem[] = [
  {
    id: "ci-1111-aaaa-bbbb-cccc",
    userId: mockUsers[0].id,
    cardId: mockCards[5].id, // Luka Doncic Prizm
    quantity: 1,
    createdAt: new Date("2026-02-20T10:00:00Z"),
  },
  {
    id: "ci-2222-aaaa-bbbb-cccc",
    userId: mockUsers[0].id,
    cardId: mockCards[9].id, // Justin Herbert
    quantity: 2,
    createdAt: new Date("2026-02-20T10:05:00Z"),
  },
];

// ---------------------------------------------------------------------------
// Mock Orders
// ---------------------------------------------------------------------------

export const mockOrders: Order[] = [
  {
    id: "ord-1111-aaaa-bbbb-cccc",
    buyerId: mockUsers[0].id,
    status: "DELIVERED",
    totalAmount: 75.0,
    shippingAddress: "123 Main St, Springfield, IL 62701",
    stripePaymentId: "pi_mock_abc123",
    createdAt: new Date("2026-01-15T12:00:00Z"),
    updatedAt: new Date("2026-01-20T16:00:00Z"),
  },
  {
    id: "ord-2222-aaaa-bbbb-cccc",
    buyerId: mockUsers[0].id,
    status: "SHIPPED",
    totalAmount: 95.0,
    shippingAddress: "123 Main St, Springfield, IL 62701",
    stripePaymentId: "pi_mock_def456",
    createdAt: new Date("2026-02-10T09:00:00Z"),
    updatedAt: new Date("2026-02-12T14:00:00Z"),
  },
];

export const mockOrderItems: OrderItem[] = [
  {
    id: "oi-1111-aaaa-bbbb-cccc",
    orderId: "ord-1111-aaaa-bbbb-cccc",
    cardId: mockCards[3].id, // Ken Griffey Jr.
    quantity: 1,
    priceAtPurchase: 75.0,
  },
  {
    id: "oi-2222-aaaa-bbbb-cccc",
    orderId: "ord-2222-aaaa-bbbb-cccc",
    cardId: mockCards[9].id, // Justin Herbert
    quantity: 1,
    priceAtPurchase: 95.0,
  },
];

// ---------------------------------------------------------------------------
// Demo constants
// ---------------------------------------------------------------------------

/** Hardcoded user ID for demo -- the first mock user acts as the logged-in user */
export const DEMO_USER_ID = mockUsers[0].id;

// ---------------------------------------------------------------------------
// Helper: enrich mock data with relations
// ---------------------------------------------------------------------------

export function getCardWithSeller(card: Card): CardWithSeller {
  const seller = mockUsers.find((u) => u.id === card.sellerId);
  return {
    ...card,
    seller: seller
      ? { id: seller.id, name: seller.name, avatarUrl: seller.avatarUrl }
      : { id: card.sellerId, name: "Unknown Seller", avatarUrl: null },
  };
}

export function getCartItemsWithCards(userId: string): CartItemWithCard[] {
  return mockCartItems
    .filter((ci) => ci.userId === userId)
    .map((ci) => {
      const card = mockCards.find((c) => c.id === ci.cardId);
      if (!card) return null;
      return { ...ci, card };
    })
    .filter((ci): ci is CartItemWithCard => ci !== null);
}

export function getOrdersWithItems(buyerId: string): OrderWithItems[] {
  return mockOrders
    .filter((o) => o.buyerId === buyerId)
    .map((order) => {
      const items = mockOrderItems
        .filter((oi) => oi.orderId === order.id)
        .map((oi) => {
          const card = mockCards.find((c) => c.id === oi.cardId);
          if (!card) return null;
          return { ...oi, card };
        })
        .filter((item): item is OrderItem & { card: Card } => item !== null);
      return { ...order, items };
    });
}

// ---------------------------------------------------------------------------
// Display helpers
// ---------------------------------------------------------------------------

export const conditionLabels: Record<CardCondition, string> = {
  MINT: "Mint",
  NEAR_MINT: "Near Mint",
  EXCELLENT: "Excellent",
  GOOD: "Good",
  FAIR: "Fair",
  POOR: "Poor",
};

export const conditionBadgeVariant: Record<
  CardCondition,
  "mint" | "near-mint" | "excellent" | "good" | "fair" | "default"
> = {
  MINT: "mint",
  NEAR_MINT: "near-mint",
  EXCELLENT: "excellent",
  GOOD: "good",
  FAIR: "fair",
  POOR: "default",
};

export const sportLabels: Record<Sport, string> = {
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

export const sportIcons: Record<Sport, string> = {
  BASEBALL: "\u26be",
  BASKETBALL: "\ud83c\udfc0",
  FOOTBALL: "\ud83c\udfc8",
  HOCKEY: "\ud83c\udfd2",
  SOCCER: "\u26bd",
  POKEMON: "\u26a1",
  MAGIC_THE_GATHERING: "\ud83c\udccf",
  YUGIOH: "\ud83d\udc32",
  OTHER: "\ud83c\udff7\ufe0f",
};

export const sportBadgeVariant: Record<
  Sport,
  "primary" | "info" | "success" | "warning" | "danger" | "default"
> = {
  BASEBALL: "danger",
  BASKETBALL: "warning",
  FOOTBALL: "success",
  HOCKEY: "info",
  SOCCER: "primary",
  POKEMON: "warning",
  MAGIC_THE_GATHERING: "info",
  YUGIOH: "danger",
  OTHER: "default",
};

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

// ---------------------------------------------------------------------------
// Mock orders for dashboard (enriched for display)
// ---------------------------------------------------------------------------

export interface MockDashboardOrder {
  id: string;
  date: string;
  items: { title: string; price: number; quantity: number; imageUrl: string | null }[];
  total: number;
  status: OrderStatus;
}

export const mockDashboardOrders: MockDashboardOrder[] = [
  {
    id: "ORD-2026-001",
    date: "2026-01-15",
    items: [
      {
        title: mockCards[3]?.title ?? "Card",
        price: 75.0,
        quantity: 1,
        imageUrl: mockCards[3]?.imageUrl ?? null,
      },
    ],
    total: 75.0,
    status: "DELIVERED",
  },
  {
    id: "ORD-2026-002",
    date: "2026-02-10",
    items: [
      {
        title: mockCards[9]?.title ?? "Card",
        price: 95.0,
        quantity: 1,
        imageUrl: mockCards[9]?.imageUrl ?? null,
      },
    ],
    total: 95.0,
    status: "SHIPPED",
  },
  {
    id: "ORD-2026-003",
    date: "2026-02-25",
    items: [
      {
        title: mockCards[5]?.title ?? "Card",
        price: 450.0,
        quantity: 1,
        imageUrl: mockCards[5]?.imageUrl ?? null,
      },
      {
        title: mockCards[6]?.title ?? "Card",
        price: 185.0,
        quantity: 2,
        imageUrl: mockCards[6]?.imageUrl ?? null,
      },
    ],
    total: 820.0,
    status: "PENDING",
  },
];
