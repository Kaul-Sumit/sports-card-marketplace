import { PrismaClient, Sport, CardCondition } from "../src/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // -------------------------------------------------------------------------
  // Users (sellers)
  // -------------------------------------------------------------------------
  const mike = await prisma.user.upsert({
    where: { email: "mike.cardking@example.com" },
    update: {},
    create: {
      id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      email: "mike.cardking@example.com",
      name: "Mike's Card Kingdom",
      passwordHash: "$2b$10$placeholder_hash_1",
      avatarUrl: "https://placehold.co/100x100/3b82f6/ffffff?text=MK",
      bio: "25+ years collecting and trading sports cards. Specializing in vintage baseball and modern basketball rookies.",
    },
  });

  const sarah = await prisma.user.upsert({
    where: { email: "sarah.tradervault@example.com" },
    update: {},
    create: {
      id: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
      email: "sarah.tradervault@example.com",
      name: "Sarah's Trader Vault",
      passwordHash: "$2b$10$placeholder_hash_2",
      avatarUrl: "https://placehold.co/100x100/8b5cf6/ffffff?text=SV",
      bio: "Pokemon and TCG enthusiast. Graded card specialist. PSA and BGS submissions available.",
    },
  });

  const jake = await prisma.user.upsert({
    where: { email: "jake.elitecards@example.com" },
    update: {},
    create: {
      id: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
      email: "jake.elitecards@example.com",
      name: "Elite Cards & Collectibles",
      passwordHash: "$2b$10$placeholder_hash_3",
      avatarUrl: "https://placehold.co/100x100/ef4444/ffffff?text=EC",
      bio: "Full-time card dealer. Football, hockey, and soccer cards. Bulk deals available for shop owners.",
    },
  });

  console.log(`Created users: ${mike.name}, ${sarah.name}, ${jake.name}`);

  // -------------------------------------------------------------------------
  // Cards
  // -------------------------------------------------------------------------
  const cardsData = [
    // ---- BASEBALL ----
    {
      title: "1952 Topps Mickey Mantle #311",
      description:
        "The crown jewel of post-war baseball cards. This iconic rookie card features a young Mickey Mantle in his Yankees uniform. A cornerstone of any serious baseball card collection.",
      sport: Sport.BASEBALL,
      year: 1952,
      brand: "Topps",
      playerName: "Mickey Mantle",
      condition: CardCondition.GOOD,
      price: 4500.0,
      imageUrl:
        "https://placehold.co/400x560/1a1a2e/ffffff?text=Mickey+Mantle+1952",
      quantity: 1,
      featured: true,
      sellerId: mike.id,
    },
    {
      title: "2011 Topps Update Mike Trout RC #US175",
      description:
        "Mike Trout's flagship rookie card from the 2011 Topps Update series. One of the most sought-after modern baseball cards.",
      sport: Sport.BASEBALL,
      year: 2011,
      brand: "Topps",
      playerName: "Mike Trout",
      condition: CardCondition.NEAR_MINT,
      price: 850.0,
      imageUrl:
        "https://placehold.co/400x560/1a1a2e/ffffff?text=Mike+Trout+RC",
      quantity: 2,
      featured: true,
      sellerId: mike.id,
    },
    {
      title: "2019 Topps Chrome Fernando Tatis Jr. RC #203",
      description:
        "Fernando Tatis Jr. rookie chrome card. Sharp corners, great centering. A modern classic for any baseball collector.",
      sport: Sport.BASEBALL,
      year: 2019,
      brand: "Topps Chrome",
      playerName: "Fernando Tatis Jr.",
      condition: CardCondition.MINT,
      price: 120.0,
      imageUrl:
        "https://placehold.co/400x560/1a1a2e/ffffff?text=Tatis+Jr+RC",
      quantity: 3,
      featured: false,
      sellerId: mike.id,
    },
    {
      title: "1989 Upper Deck Ken Griffey Jr. RC #1",
      description:
        "The card that launched Upper Deck. Ken Griffey Jr.'s iconic rookie card remains one of the most recognizable cards in the hobby.",
      sport: Sport.BASEBALL,
      year: 1989,
      brand: "Upper Deck",
      playerName: "Ken Griffey Jr.",
      condition: CardCondition.EXCELLENT,
      price: 75.0,
      imageUrl:
        "https://placehold.co/400x560/1a1a2e/ffffff?text=Griffey+Jr+RC",
      quantity: 1,
      featured: false,
      sellerId: mike.id,
    },

    // ---- BASKETBALL ----
    {
      title: "1986 Fleer Michael Jordan RC #57",
      description:
        "The most iconic basketball card ever produced. Michael Jordan's Fleer rookie in beautiful condition with vibrant colors and clean edges.",
      sport: Sport.BASKETBALL,
      year: 1986,
      brand: "Fleer",
      playerName: "Michael Jordan",
      condition: CardCondition.GOOD,
      price: 3200.0,
      imageUrl:
        "https://placehold.co/400x560/7c2d12/ffffff?text=Michael+Jordan+RC",
      quantity: 1,
      featured: true,
      sellerId: mike.id,
    },
    {
      title: "2018 Panini Prizm Luka Doncic RC #280",
      description:
        "Luka Doncic's coveted Prizm rookie card. Base version with razor-sharp corners. A cornerstone of any modern basketball collection.",
      sport: Sport.BASKETBALL,
      year: 2018,
      brand: "Panini Prizm",
      playerName: "Luka Doncic",
      condition: CardCondition.NEAR_MINT,
      price: 450.0,
      imageUrl:
        "https://placehold.co/400x560/7c2d12/ffffff?text=Luka+Doncic+RC",
      quantity: 2,
      featured: true,
      sellerId: mike.id,
    },
    {
      title: "2020 Panini Prizm Anthony Edwards RC #258",
      description:
        "Anthony Edwards rookie Prizm card. The #1 pick continues to rise in the hobby as he dominates on the court.",
      sport: Sport.BASKETBALL,
      year: 2020,
      brand: "Panini Prizm",
      playerName: "Anthony Edwards",
      condition: CardCondition.MINT,
      price: 185.0,
      imageUrl:
        "https://placehold.co/400x560/7c2d12/ffffff?text=Ant+Edwards+RC",
      quantity: 4,
      featured: false,
      sellerId: mike.id,
    },
    {
      title: "2003 Topps Chrome LeBron James RC #111",
      description:
        "King James' Topps Chrome rookie card. A must-have for any basketball card collector. Clean refractor surface with excellent eye appeal.",
      sport: Sport.BASKETBALL,
      year: 2003,
      brand: "Topps Chrome",
      playerName: "LeBron James",
      condition: CardCondition.EXCELLENT,
      price: 2100.0,
      imageUrl:
        "https://placehold.co/400x560/7c2d12/ffffff?text=LeBron+James+RC",
      quantity: 1,
      featured: true,
      sellerId: mike.id,
    },

    // ---- FOOTBALL ----
    {
      title: "2017 Panini Prizm Patrick Mahomes RC #269",
      description:
        "Patrick Mahomes II Prizm rookie card. The most valuable modern football card. Already a two-time Super Bowl champion.",
      sport: Sport.FOOTBALL,
      year: 2017,
      brand: "Panini Prizm",
      playerName: "Patrick Mahomes",
      condition: CardCondition.NEAR_MINT,
      price: 950.0,
      imageUrl:
        "https://placehold.co/400x560/166534/ffffff?text=Mahomes+RC",
      quantity: 1,
      featured: true,
      sellerId: jake.id,
    },
    {
      title: "2020 Panini Prizm Justin Herbert RC #325",
      description:
        "Justin Herbert's Prizm rookie card. The Chargers QB burst onto the scene and this card has been climbing ever since.",
      sport: Sport.FOOTBALL,
      year: 2020,
      brand: "Panini Prizm",
      playerName: "Justin Herbert",
      condition: CardCondition.MINT,
      price: 95.0,
      imageUrl:
        "https://placehold.co/400x560/166534/ffffff?text=Herbert+RC",
      quantity: 5,
      featured: false,
      sellerId: jake.id,
    },
    {
      title: "2000 Playoff Contenders Tom Brady RC Auto #144",
      description:
        "The holy grail of modern football cards. Tom Brady's on-card rookie autograph from Playoff Contenders. Authenticated and verified.",
      sport: Sport.FOOTBALL,
      year: 2000,
      brand: "Playoff Contenders",
      playerName: "Tom Brady",
      condition: CardCondition.GOOD,
      price: 5000.0,
      imageUrl:
        "https://placehold.co/400x560/166534/ffffff?text=Tom+Brady+Auto",
      quantity: 1,
      featured: true,
      sellerId: jake.id,
    },
    {
      title: "2021 Panini Donruss Ja'Marr Chase RC #262",
      description:
        "Ja'Marr Chase Donruss rated rookie card. The Bengals' electric wide receiver. Great value pickup for football collectors.",
      sport: Sport.FOOTBALL,
      year: 2021,
      brand: "Panini Donruss",
      playerName: "Ja'Marr Chase",
      condition: CardCondition.NEAR_MINT,
      price: 25.0,
      imageUrl:
        "https://placehold.co/400x560/166534/ffffff?text=Chase+RC",
      quantity: 8,
      featured: false,
      sellerId: jake.id,
    },

    // ---- HOCKEY ----
    {
      title: "2015 Upper Deck Young Guns Connor McDavid RC #201",
      description:
        "Connor McDavid's Upper Deck Young Guns rookie card. The generational talent and face of the NHL. A blue-chip investment card.",
      sport: Sport.HOCKEY,
      year: 2015,
      brand: "Upper Deck",
      playerName: "Connor McDavid",
      condition: CardCondition.NEAR_MINT,
      price: 380.0,
      imageUrl:
        "https://placehold.co/400x560/1e3a5f/ffffff?text=McDavid+RC",
      quantity: 1,
      featured: true,
      sellerId: jake.id,
    },
    {
      title: "1979 O-Pee-Chee Wayne Gretzky RC #18",
      description:
        "The Great One's rookie card. Wayne Gretzky's O-Pee-Chee RC is one of the most valuable hockey cards in existence.",
      sport: Sport.HOCKEY,
      year: 1979,
      brand: "O-Pee-Chee",
      playerName: "Wayne Gretzky",
      condition: CardCondition.FAIR,
      price: 1800.0,
      imageUrl:
        "https://placehold.co/400x560/1e3a5f/ffffff?text=Gretzky+RC",
      quantity: 1,
      featured: false,
      sellerId: jake.id,
    },

    // ---- SOCCER ----
    {
      title: "2018 Panini Prizm World Cup Kylian Mbappe RC #F-KM",
      description:
        "Kylian Mbappe's Prizm World Cup card. The French superstar's first major card. Rapidly appreciating in value.",
      sport: Sport.SOCCER,
      year: 2018,
      brand: "Panini Prizm",
      playerName: "Kylian Mbappe",
      condition: CardCondition.MINT,
      price: 675.0,
      imageUrl:
        "https://placehold.co/400x560/4a044e/ffffff?text=Mbappe+RC",
      quantity: 1,
      featured: true,
      sellerId: jake.id,
    },
    {
      title: "2004 Panini Mega Cracks Lionel Messi RC #71",
      description:
        "Lionel Messi's Mega Cracks rookie card from 2004. Extremely rare Spanish release. One of the most important soccer cards ever made.",
      sport: Sport.SOCCER,
      year: 2004,
      brand: "Panini Mega Cracks",
      playerName: "Lionel Messi",
      condition: CardCondition.GOOD,
      price: 3500.0,
      imageUrl:
        "https://placehold.co/400x560/4a044e/ffffff?text=Messi+RC",
      quantity: 1,
      featured: true,
      sellerId: jake.id,
    },

    // ---- POKEMON ----
    {
      title: "1999 Pokemon Base Set Charizard Holo #4",
      description:
        "The most iconic Pokemon card ever printed. First Edition Base Set Charizard holographic. Unlimited print run but still highly desirable.",
      sport: Sport.POKEMON,
      year: 1999,
      brand: "Pokemon TCG",
      playerName: "Charizard",
      condition: CardCondition.GOOD,
      price: 850.0,
      imageUrl:
        "https://placehold.co/400x560/b91c1c/ffffff?text=Charizard+Holo",
      quantity: 1,
      featured: true,
      sellerId: sarah.id,
    },
    {
      title: "2023 Pokemon 151 Mew ex SAR #205",
      description:
        "Mew ex Special Art Rare from the Pokemon 151 set. Stunning full-art illustration. One of the most popular modern Pokemon pulls.",
      sport: Sport.POKEMON,
      year: 2023,
      brand: "Pokemon TCG",
      playerName: "Mew",
      condition: CardCondition.MINT,
      price: 95.0,
      imageUrl:
        "https://placehold.co/400x560/b91c1c/ffffff?text=Mew+ex+SAR",
      quantity: 3,
      featured: false,
      sellerId: sarah.id,
    },
    {
      title: "2016 Pokemon Evolutions Charizard Holo #11",
      description:
        "Charizard holographic from the Evolutions set. A modern reprint homage to the original Base Set artwork. Great entry-level collector card.",
      sport: Sport.POKEMON,
      year: 2016,
      brand: "Pokemon TCG",
      playerName: "Charizard",
      condition: CardCondition.NEAR_MINT,
      price: 45.0,
      imageUrl:
        "https://placehold.co/400x560/b91c1c/ffffff?text=Evolutions+Charizard",
      quantity: 6,
      featured: false,
      sellerId: sarah.id,
    },
    {
      title: "1999 Pokemon Base Set Pikachu #58",
      description:
        "The beloved Pikachu from the original Base Set. Yellow cheeks variant. A nostalgic staple for any Pokemon collector.",
      sport: Sport.POKEMON,
      year: 1999,
      brand: "Pokemon TCG",
      playerName: "Pikachu",
      condition: CardCondition.EXCELLENT,
      price: 18.0,
      imageUrl:
        "https://placehold.co/400x560/b91c1c/ffffff?text=Pikachu+Base",
      quantity: 10,
      featured: false,
      sellerId: sarah.id,
    },

    // ---- MAGIC THE GATHERING ----
    {
      title: "1993 MTG Alpha Black Lotus",
      description:
        "The most legendary Magic: The Gathering card. Alpha edition Black Lotus. The pinnacle of TCG collecting. Authenticated.",
      sport: Sport.MAGIC_THE_GATHERING,
      year: 1993,
      brand: "Wizards of the Coast",
      playerName: "Black Lotus",
      condition: CardCondition.POOR,
      price: 4800.0,
      imageUrl:
        "https://placehold.co/400x560/1e1b4b/ffffff?text=Black+Lotus",
      quantity: 1,
      featured: true,
      sellerId: sarah.id,
    },
    {
      title: "2023 MTG Lord of the Rings The One Ring (Serialized)",
      description:
        "The One Ring serialized card from the Lord of the Rings Universes Beyond set. Extremely limited. A modern grail for MTG collectors.",
      sport: Sport.MAGIC_THE_GATHERING,
      year: 2023,
      brand: "Wizards of the Coast",
      playerName: "The One Ring",
      condition: CardCondition.MINT,
      price: 1200.0,
      imageUrl:
        "https://placehold.co/400x560/1e1b4b/ffffff?text=The+One+Ring",
      quantity: 1,
      featured: true,
      sellerId: sarah.id,
    },

    // ---- YUGIOH ----
    {
      title: "2002 Yu-Gi-Oh! Blue-Eyes White Dragon LOB-001",
      description:
        "Blue-Eyes White Dragon from the Legend of Blue Eyes White Dragon set. Ultra Rare 1st Edition. The most iconic Yu-Gi-Oh! card.",
      sport: Sport.YUGIOH,
      year: 2002,
      brand: "Konami",
      playerName: "Blue-Eyes White Dragon",
      condition: CardCondition.NEAR_MINT,
      price: 550.0,
      imageUrl:
        "https://placehold.co/400x560/4338ca/ffffff?text=Blue+Eyes",
      quantity: 1,
      featured: true,
      sellerId: sarah.id,
    },
    {
      title: "2002 Yu-Gi-Oh! Dark Magician SDY-006",
      description:
        "Dark Magician from the Starter Deck Yugi. Ultra Rare. Yugi's signature monster card in great condition.",
      sport: Sport.YUGIOH,
      year: 2002,
      brand: "Konami",
      playerName: "Dark Magician",
      condition: CardCondition.EXCELLENT,
      price: 35.0,
      imageUrl:
        "https://placehold.co/400x560/4338ca/ffffff?text=Dark+Magician",
      quantity: 3,
      featured: false,
      sellerId: sarah.id,
    },
  ];

  for (const card of cardsData) {
    await prisma.card.create({ data: card });
  }

  console.log(`Created ${cardsData.length} cards`);
  console.log("Seeding complete!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
