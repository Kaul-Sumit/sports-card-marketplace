import { NextResponse } from "next/server";
import { DEMO_USER_ID, getOrdersWithItems } from "@/lib/mock-data";

// ---------------------------------------------------------------------------
// GET /api/orders — List orders for the current user
// ---------------------------------------------------------------------------

export async function GET() {
  try {
    // In production, get userId from auth session/token
    const userId = DEMO_USER_ID;

    // -----------------------------------------------------------------------
    // PRODUCTION: Replace with Prisma query
    // const orders = await prisma.order.findMany({
    //   where: { buyerId: userId },
    //   include: {
    //     items: {
    //       include: { card: true },
    //     },
    //   },
    //   orderBy: { createdAt: "desc" },
    // });
    // -----------------------------------------------------------------------

    const orders = getOrdersWithItems(userId);

    // Sort newest first
    orders.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return NextResponse.json(
      { data: orders, error: null },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/orders] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred while fetching orders.",
        },
      },
      { status: 500 }
    );
  }
}
