import { NextRequest, NextResponse } from "next/server";
import {
  mockCartItems,
  mockCards,
  mockOrders,
  mockOrderItems,
  mockUsers,
  DEMO_USER_ID,
  getCartItemsWithCards,
} from "@/lib/mock-data";
import { createCheckoutSession } from "@/lib/stripe";
import { generateId } from "@/lib/utils";
import type { Order, OrderItem } from "@/types";

// ---------------------------------------------------------------------------
// POST /api/checkout — Create a checkout session from the current cart
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { shippingAddress } = body;
    const userId = DEMO_USER_ID;

    // Validate shipping address
    if (
      !shippingAddress ||
      typeof shippingAddress !== "string" ||
      shippingAddress.trim().length === 0
    ) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: "shippingAddress is required and must be a non-empty string.",
          },
        },
        { status: 400 }
      );
    }

    // Get cart items
    const cartItemsWithCards = getCartItemsWithCards(userId);

    if (cartItemsWithCards.length === 0) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "EMPTY_CART",
            message: "Your cart is empty. Add items before checking out.",
          },
        },
        { status: 400 }
      );
    }

    // Calculate total
    const totalAmount = cartItemsWithCards.reduce(
      (sum, item) => sum + item.card.price * item.quantity,
      0
    );

    // -----------------------------------------------------------------------
    // PRODUCTION: Create order in database first, then create Stripe session
    //
    // const order = await prisma.order.create({
    //   data: {
    //     buyerId: userId,
    //     status: "PENDING",
    //     totalAmount,
    //     shippingAddress: shippingAddress.trim(),
    //     items: {
    //       create: cartItemsWithCards.map((ci) => ({
    //         cardId: ci.cardId,
    //         quantity: ci.quantity,
    //         priceAtPurchase: ci.card.price,
    //       })),
    //     },
    //   },
    // });
    //
    // Then pass the real Stripe session creation params to createCheckoutSession:
    // const { sessionUrl } = await createCheckoutSession({
    //   lineItems: cartItemsWithCards.map((ci) => ({
    //     name: ci.card.title,
    //     price: ci.card.price,
    //     quantity: ci.quantity,
    //     imageUrl: ci.card.imageUrl,
    //   })),
    //   orderId: order.id,
    //   customerEmail: user.email,
    // });
    //
    // Clear the cart after successful session creation:
    // await prisma.cartItem.deleteMany({ where: { userId } });
    // -----------------------------------------------------------------------

    // Create mock order
    const orderId = generateId();
    const now = new Date();

    const newOrder: Order = {
      id: orderId,
      buyerId: userId,
      status: "PENDING",
      totalAmount: Math.round(totalAmount * 100) / 100,
      shippingAddress: shippingAddress.trim(),
      stripePaymentId: null, // Set after Stripe payment completes
      createdAt: now,
      updatedAt: now,
    };

    const newOrderItems: OrderItem[] = cartItemsWithCards.map((ci) => ({
      id: generateId(),
      orderId,
      cardId: ci.cardId,
      quantity: ci.quantity,
      priceAtPurchase: ci.card.price,
    }));

    // Persist mock data in memory for the session
    mockOrders.push(newOrder);
    mockOrderItems.push(...newOrderItems);

    // Create checkout session (mock Stripe for demo)
    const demoUser = mockUsers.find((u) => u.id === userId);
    const { sessionUrl } = await createCheckoutSession({
      lineItems: cartItemsWithCards.map((ci) => ({
        name: ci.card.title,
        price: ci.card.price,
        quantity: ci.quantity,
        imageUrl: ci.card.imageUrl,
      })),
      orderId,
      customerEmail: demoUser?.email,
    });

    // Clear the cart after checkout
    const userCartIndices = mockCartItems
      .map((ci, idx) => (ci.userId === userId ? idx : -1))
      .filter((idx) => idx !== -1)
      .reverse(); // Reverse so splice indices stay valid

    for (const idx of userCartIndices) {
      mockCartItems.splice(idx, 1);
    }

    return NextResponse.json(
      {
        data: {
          sessionUrl,
          orderId,
        },
        error: null,
      },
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

    console.error("[POST /api/checkout] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred during checkout.",
        },
      },
      { status: 500 }
    );
  }
}
