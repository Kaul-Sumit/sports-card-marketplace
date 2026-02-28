import { NextRequest, NextResponse } from "next/server";
import { mockCards, mockUsers, DEMO_USER_ID } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { Card, Sport, CardCondition } from "@/types";

// ---------------------------------------------------------------------------
// GET /api/cards — List cards with filtering, sorting, and pagination
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    // Parse query parameters
    const sport = searchParams.get("sport") as Sport | null;
    const condition = searchParams.get("condition") as CardCondition | null;
    const minPrice = searchParams.get("minPrice")
      ? parseFloat(searchParams.get("minPrice")!)
      : null;
    const maxPrice = searchParams.get("maxPrice")
      ? parseFloat(searchParams.get("maxPrice")!)
      : null;
    const brand = searchParams.get("brand");
    const year = searchParams.get("year")
      ? parseInt(searchParams.get("year")!, 10)
      : null;
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") ?? "newest";
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10))
    );

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace this block with a Prisma query
    // const cards = await prisma.card.findMany({
    //   where: {
    //     ...(sport && { sport }),
    //     ...(condition && { condition }),
    //     ...(minPrice != null && { price: { gte: minPrice } }),
    //     ...(maxPrice != null && { price: { ...((minPrice != null) && { gte: minPrice }), lte: maxPrice } }),
    //     ...(brand && { brand: { contains: brand, mode: "insensitive" } }),
    //     ...(year && { year }),
    //     ...(search && {
    //       OR: [
    //         { title: { contains: search, mode: "insensitive" } },
    //         { playerName: { contains: search, mode: "insensitive" } },
    //         { description: { contains: search, mode: "insensitive" } },
    //       ],
    //     }),
    //   },
    //   orderBy: sortMap[sort],
    //   skip: (page - 1) * limit,
    //   take: limit,
    //   include: { seller: { select: { id: true, name: true, avatarUrl: true } } },
    // });
    // -----------------------------------------------------------------------

    // Filter mock data
    let filtered = [...mockCards];

    if (sport) {
      filtered = filtered.filter((c) => c.sport === sport);
    }
    if (condition) {
      filtered = filtered.filter((c) => c.condition === condition);
    }
    if (minPrice != null) {
      filtered = filtered.filter((c) => c.price >= minPrice);
    }
    if (maxPrice != null) {
      filtered = filtered.filter((c) => c.price <= maxPrice);
    }
    if (brand) {
      filtered = filtered.filter((c) =>
        c.brand.toLowerCase().includes(brand.toLowerCase())
      );
    }
    if (year != null) {
      filtered = filtered.filter((c) => c.year === year);
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.playerName.toLowerCase().includes(q) ||
          (c.description && c.description.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (sort) {
      case "price_asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "name_asc":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // Default to newest
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }

    // Paginate
    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return NextResponse.json(
      {
        data: paginated,
        error: null,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/cards] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while fetching cards.",
        },
      },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------------------------
// POST /api/cards — Create a new card listing
// ---------------------------------------------------------------------------

const VALID_SPORTS: Sport[] = [
  "BASEBALL",
  "BASKETBALL",
  "FOOTBALL",
  "HOCKEY",
  "SOCCER",
  "POKEMON",
  "MAGIC_THE_GATHERING",
  "YUGIOH",
  "OTHER",
];

const VALID_CONDITIONS: CardCondition[] = [
  "MINT",
  "NEAR_MINT",
  "EXCELLENT",
  "GOOD",
  "FAIR",
  "POOR",
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      title,
      description,
      sport,
      year,
      brand,
      playerName,
      condition,
      price,
      imageUrl,
      quantity,
    } = body;

    // Validate required fields
    const errors: string[] = [];

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      errors.push("title is required and must be a non-empty string");
    }
    if (!sport || !VALID_SPORTS.includes(sport)) {
      errors.push(
        `sport is required and must be one of: ${VALID_SPORTS.join(", ")}`
      );
    }
    if (year == null || typeof year !== "number" || year < 1850 || year > 2030) {
      errors.push("year is required and must be a number between 1850 and 2030");
    }
    if (!brand || typeof brand !== "string" || brand.trim().length === 0) {
      errors.push("brand is required and must be a non-empty string");
    }
    if (
      !playerName ||
      typeof playerName !== "string" ||
      playerName.trim().length === 0
    ) {
      errors.push("playerName is required and must be a non-empty string");
    }
    if (!condition || !VALID_CONDITIONS.includes(condition)) {
      errors.push(
        `condition is required and must be one of: ${VALID_CONDITIONS.join(", ")}`
      );
    }
    if (price == null || typeof price !== "number" || price <= 0) {
      errors.push("price is required and must be a positive number");
    }

    if (errors.length > 0) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: errors.join("; "),
          },
        },
        { status: 400 }
      );
    }

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma create
    // const card = await prisma.card.create({
    //   data: {
    //     title: title.trim(),
    //     description: description?.trim() ?? null,
    //     sport,
    //     year,
    //     brand: brand.trim(),
    //     playerName: playerName.trim(),
    //     condition,
    //     price,
    //     imageUrl: imageUrl ?? null,
    //     quantity: quantity ?? 1,
    //     sellerId: currentUserId, // from auth middleware
    //   },
    // });
    // -----------------------------------------------------------------------

    const now = new Date();
    const newCard: Card = {
      id: generateId(),
      title: title.trim(),
      description: description?.trim() ?? null,
      sport,
      year,
      brand: brand.trim(),
      playerName: playerName.trim(),
      condition,
      price,
      imageUrl: imageUrl ?? null,
      quantity: quantity ?? 1,
      featured: false,
      sellerId: DEMO_USER_ID, // In production, use authenticated user ID
      createdAt: now,
      updatedAt: now,
    };

    // In a real app this would persist to DB. For demo we just return it.
    // mockCards.push(newCard); // Uncomment to persist in-memory during session

    return NextResponse.json(
      { data: newCard, error: null },
      { status: 201 }
    );
  } catch (error) {
    // Handle JSON parse errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "BAD_REQUEST",
            message: "Invalid JSON in request body.",
          },
        },
        { status: 400 }
      );
    }

    console.error("[POST /api/cards] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while creating the card.",
        },
      },
      { status: 500 }
    );
  }
}
