import { NextRequest, NextResponse } from "next/server";
import {
  mockCartItems,
  mockCards,
  DEMO_USER_ID,
  getCartItemsWithCards,
} from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { CartItem } from "@/types";

// ---------------------------------------------------------------------------
// Helper: compute cart summary from items with cards
// ---------------------------------------------------------------------------

function buildCartResponse(userId: string) {
  const itemsWithCards = getCartItemsWithCards(userId);
  const subtotal = itemsWithCards.reduce(
    (sum, item) => sum + item.card.price * item.quantity,
    0
  );
  const itemCount = itemsWithCards.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items: itemsWithCards,
    subtotal: Math.round(subtotal * 100) / 100,
    itemCount,
  };
}

// ---------------------------------------------------------------------------
// GET /api/cart — Get current user's cart
// ---------------------------------------------------------------------------

export async function GET() {
  try {
    // In production, get userId from auth session/token
    const userId = DEMO_USER_ID;

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma query
    // const cartItems = await prisma.cartItem.findMany({
    //   where: { userId },
    //   include: { card: true },
    //   orderBy: { createdAt: "desc" },
    // });
    // -----------------------------------------------------------------------

    const cart = buildCartResponse(userId);

    return NextResponse.json(
      { data: cart, error: null },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/cart] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while fetching the cart.",
        },
      },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------------------------
// POST /api/cart — Add item to cart
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cardId, quantity } = body;
    const userId = DEMO_USER_ID;

    // Validate
    if (!cardId || typeof cardId !== "string") {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: "cardId is required and must be a string.",
          },
        },
        { status: 400 }
      );
    }

    const requestedQty = quantity != null ? Math.max(1, Math.floor(quantity)) : 1;

    // Verify the card exists
    const card = mockCards.find((c) => c.id === cardId);
    if (!card) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "NOT_FOUND",
            message: `Card with ID "${cardId}" was not found.`,
          },
        },
        { status: 404 }
      );
    }

    // Check available quantity
    if (card.quantity < requestedQty) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INSUFFICIENT_STOCK",
            message: `Only ${card.quantity} available in stock.`,
          },
        },
        { status: 400 }
      );
    }

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma upsert
    // const cartItem = await prisma.cartItem.upsert({
    //   where: { userId_cardId: { userId, cardId } },
    //   update: { quantity: { increment: requestedQty } },
    //   create: { userId, cardId, quantity: requestedQty },
    // });
    // -----------------------------------------------------------------------

    // Check if item already in cart
    const existingIndex = mockCartItems.findIndex(
      (ci) => ci.userId === userId && ci.cardId === cardId
    );

    if (existingIndex !== -1) {
      // Update existing quantity
      mockCartItems[existingIndex] = {
        ...mockCartItems[existingIndex],
        quantity: mockCartItems[existingIndex].quantity + requestedQty,
      };
    } else {
      // Add new cart item
      const newItem: CartItem = {
        id: generateId(),
        userId,
        cardId,
        quantity: requestedQty,
        createdAt: new Date(),
      };
      mockCartItems.push(newItem);
    }

    const cart = buildCartResponse(userId);

    return NextResponse.json(
      { data: cart, error: null },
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

    console.error("[POST /api/cart] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while adding to cart.",
        },
      },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------------------------
// PUT /api/cart — Update cart item quantity
// ---------------------------------------------------------------------------

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { cardId, quantity } = body;
    const userId = DEMO_USER_ID;

    // Validate
    if (!cardId || typeof cardId !== "string") {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: "cardId is required and must be a string.",
          },
        },
        { status: 400 }
      );
    }

    if (quantity == null || typeof quantity !== "number" || quantity < 1) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: "quantity is required and must be at least 1.",
          },
        },
        { status: 400 }
      );
    }

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma update
    // const cartItem = await prisma.cartItem.update({
    //   where: { userId_cardId: { userId, cardId } },
    //   data: { quantity },
    // });
    // -----------------------------------------------------------------------

    const existingIndex = mockCartItems.findIndex(
      (ci) => ci.userId === userId && ci.cardId === cardId
    );

    if (existingIndex === -1) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "NOT_FOUND",
            message: "Cart item not found.",
          },
        },
        { status: 404 }
      );
    }

    // Verify stock
    const card = mockCards.find((c) => c.id === cardId);
    if (card && quantity > card.quantity) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INSUFFICIENT_STOCK",
            message: `Only ${card.quantity} available in stock.`,
          },
        },
        { status: 400 }
      );
    }

    mockCartItems[existingIndex] = {
      ...mockCartItems[existingIndex],
      quantity: Math.floor(quantity),
    };

    const cart = buildCartResponse(userId);

    return NextResponse.json(
      { data: cart, error: null },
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

    console.error("[PUT /api/cart] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while updating the cart.",
        },
      },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------------------------
// DELETE /api/cart — Remove item from cart
// ---------------------------------------------------------------------------

export async function DELETE(request: NextRequest) {
  try {
    const userId = DEMO_USER_ID;

    // Accept cardId from body or query param
    let cardId: string | null = null;

    // Try query parameter first
    cardId = request.nextUrl.searchParams.get("cardId");

    // If not in query params, try request body
    if (!cardId) {
      try {
        const body = await request.json();
        cardId = body.cardId ?? null;
      } catch {
        // Body might be empty for query-param-based deletion
      }
    }

    if (!cardId) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message:
              "cardId is required (as query parameter or in request body).",
          },
        },
        { status: 400 }
      );
    }

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma delete
    // await prisma.cartItem.delete({
    //   where: { userId_cardId: { userId, cardId } },
    // });
    // -----------------------------------------------------------------------

    const existingIndex = mockCartItems.findIndex(
      (ci) => ci.userId === userId && ci.cardId === cardId
    );

    if (existingIndex === -1) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "NOT_FOUND",
            message: "Cart item not found.",
          },
        },
        { status: 404 }
      );
    }

    mockCartItems.splice(existingIndex, 1);

    const cart = buildCartResponse(userId);

    return NextResponse.json(
      { data: cart, error: null },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DELETE /api/cart] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while removing from cart.",
        },
      },
      { status: 500 }
    );
  }
}
