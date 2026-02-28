// ---------------------------------------------------------------------------
// Stripe helper — mock implementation for MVP demo
// ---------------------------------------------------------------------------
// In production, uncomment the real Stripe SDK usage below and remove the
// mock function. Ensure STRIPE_SECRET_KEY is set in your environment.
// ---------------------------------------------------------------------------

// import Stripe from "stripe";
//
// if (!process.env.STRIPE_SECRET_KEY) {
//   throw new Error("Missing STRIPE_SECRET_KEY environment variable");
// }
//
// export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
//   apiVersion: "2024-06-20",
//   typescript: true,
// });

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface LineItem {
  name: string;
  price: number; // in dollars
  quantity: number;
  imageUrl?: string | null;
}

interface CheckoutSessionParams {
  lineItems: LineItem[];
  orderId: string;
  customerEmail?: string;
  successUrl?: string;
  cancelUrl?: string;
}

interface CheckoutSessionResult {
  sessionId: string;
  sessionUrl: string;
}

// ---------------------------------------------------------------------------
// Production: Create a real Stripe Checkout session
// ---------------------------------------------------------------------------
//
// export async function createCheckoutSession(
//   params: CheckoutSessionParams
// ): Promise<CheckoutSessionResult> {
//   const session = await stripe.checkout.sessions.create({
//     mode: "payment",
//     payment_method_types: ["card"],
//     customer_email: params.customerEmail,
//     line_items: params.lineItems.map((item) => ({
//       price_data: {
//         currency: "usd",
//         product_data: {
//           name: item.name,
//           images: item.imageUrl ? [item.imageUrl] : [],
//         },
//         unit_amount: Math.round(item.price * 100), // Stripe uses cents
//       },
//       quantity: item.quantity,
//     })),
//     metadata: {
//       orderId: params.orderId,
//     },
//     success_url:
//       params.successUrl ??
//       `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
//     cancel_url:
//       params.cancelUrl ??
//       `${process.env.NEXT_PUBLIC_APP_URL}/cart`,
//   });
//
//   return {
//     sessionId: session.id,
//     sessionUrl: session.url!,
//   };
// }

// ---------------------------------------------------------------------------
// Demo: Mock Stripe Checkout session creation
// ---------------------------------------------------------------------------

export async function createCheckoutSession(
  params: CheckoutSessionParams
): Promise<CheckoutSessionResult> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 200));

  const mockSessionId = `cs_mock_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  const total = params.lineItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  console.log(
    `[MOCK STRIPE] Created checkout session ${mockSessionId} for $${total.toFixed(2)} (order: ${params.orderId})`
  );

  return {
    sessionId: mockSessionId,
    sessionUrl: `/checkout/success?session_id=${mockSessionId}&order_id=${params.orderId}`,
  };
}

// ---------------------------------------------------------------------------
// Verify Stripe webhook signature (production only)
// ---------------------------------------------------------------------------
//
// export function verifyWebhookSignature(
//   payload: string | Buffer,
//   signature: string
// ): Stripe.Event {
//   const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
//   if (!webhookSecret) {
//     throw new Error("Missing STRIPE_WEBHOOK_SECRET environment variable");
//   }
//   return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
// }
