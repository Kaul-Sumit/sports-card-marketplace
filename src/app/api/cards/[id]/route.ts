import { NextRequest, NextResponse } from "next/server";
import { mockCards, getCardWithSeller } from "@/lib/mock-data";

// ---------------------------------------------------------------------------
// GET /api/cards/[id] — Get a single card by ID (with seller info)
// ---------------------------------------------------------------------------

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma query
    // const card = await prisma.card.findUnique({
    //   where: { id },
    //   include: {
    //     seller: { select: { id: true, name: true, avatarUrl: true, bio: true } },
    //   },
    // });
    // -----------------------------------------------------------------------

    const card = mockCards.find((c) => c.id === id);

    if (!card) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "NOT_FOUND",
            message: `Card with ID "${id}" was not found.`,
          },
        },
        { status: 404 }
      );
    }

    const cardWithSeller = getCardWithSeller(card);

    return NextResponse.json(
      { data: cardWithSeller, error: null },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/cards/[id]] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while fetching the card.",
        },
      },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------------------------
// PUT /api/cards/[id] — Update a card listing (partial update)
// ---------------------------------------------------------------------------

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma update
    // const card = await prisma.card.update({
    //   where: { id, sellerId: currentUserId },
    //   data: {
    //     ...(body.title && { title: body.title.trim() }),
    //     ...(body.description !== undefined && { description: body.description?.trim() ?? null }),
    //     ...(body.sport && { sport: body.sport }),
    //     ...(body.year && { year: body.year }),
    //     ...(body.brand && { brand: body.brand.trim() }),
    //     ...(body.playerName && { playerName: body.playerName.trim() }),
    //     ...(body.condition && { condition: body.condition }),
    //     ...(body.price != null && { price: body.price }),
    //     ...(body.imageUrl !== undefined && { imageUrl: body.imageUrl }),
    //     ...(body.quantity != null && { quantity: body.quantity }),
    //   },
    // });
    // -----------------------------------------------------------------------

    const cardIndex = mockCards.findIndex((c) => c.id === id);

    if (cardIndex === -1) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "NOT_FOUND",
            message: `Card with ID "${id}" was not found.`,
          },
        },
        { status: 404 }
      );
    }

    // Validate specific fields if provided
    if (body.price != null && (typeof body.price !== "number" || body.price <= 0)) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: "price must be a positive number.",
          },
        },
        { status: 400 }
      );
    }

    if (body.quantity != null && (typeof body.quantity !== "number" || body.quantity < 0)) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: "quantity must be a non-negative number.",
          },
        },
        { status: 400 }
      );
    }

    // Apply partial update to mock data
    const existingCard = mockCards[cardIndex];
    const updatedCard = {
      ...existingCard,
      ...(body.title && { title: body.title.trim() }),
      ...(body.description !== undefined && {
        description: body.description?.trim() ?? null,
      }),
      ...(body.sport && { sport: body.sport }),
      ...(body.year && { year: body.year }),
      ...(body.brand && { brand: body.brand.trim() }),
      ...(body.playerName && { playerName: body.playerName.trim() }),
      ...(body.condition && { condition: body.condition }),
      ...(body.price != null && { price: body.price }),
      ...(body.imageUrl !== undefined && { imageUrl: body.imageUrl }),
      ...(body.quantity != null && { quantity: body.quantity }),
      updatedAt: new Date(),
    };

    // In a real app, this would persist. For demo we return the merged result.
    // mockCards[cardIndex] = updatedCard;

    return NextResponse.json(
      { data: updatedCard, error: null },
      { status: 200 }
    );
  } catch (error) {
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

    console.error("[PUT /api/cards/[id]] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while updating the card.",
        },
      },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------------------------
// DELETE /api/cards/[id] — Soft-delete a card listing
// ---------------------------------------------------------------------------

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // -----------------------------------------------------------------------
    // PRODUCTION: Soft delete with Prisma
    // await prisma.card.update({
    //   where: { id, sellerId: currentUserId },
    //   data: { deletedAt: new Date() },
    // });
    // Note: Add a `deletedAt DateTime?` field to the Card model for soft deletes.
    // Also update all queries to filter out deleted records:
    //   where: { deletedAt: null, ... }
    // -----------------------------------------------------------------------

    const card = mockCards.find((c) => c.id === id);

    if (!card) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "NOT_FOUND",
            message: `Card with ID "${id}" was not found.`,
          },
        },
        { status: 404 }
      );
    }

    // In a real app, mark card as deleted.
    // mockCards = mockCards.filter((c) => c.id !== id);

    // Return 204 No Content on successful deletion
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("[DELETE /api/cards/[id]] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while deleting the card.",
        },
      },
      { status: 500 }
    );
  }
}
