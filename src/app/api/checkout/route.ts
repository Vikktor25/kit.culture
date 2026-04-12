import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { PrismaClient } from '@prisma/client';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2026-03-25.dahlia' as any,
});

const prisma = new PrismaClient();

const EXCHANGE_RATES: Record<string, number> = {
  RON: 1,
  EUR: 5.0,
  USD: 4.6,
};

function parsePriceToRON(priceStr: string | number) {
  if (typeof priceStr === "number") return priceStr;
  const match = priceStr.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

export async function POST(req: Request) {
  try {
    const { cartItems, currency } = await req.json();

    if (!cartItems || cartItems.length === 0) {
      return new NextResponse("Not Found: Cart is empty", { status: 400 });
    }

    const targetCurrency = (currency || "RON").toLowerCase();
    const rate = EXCHANGE_RATES[currency || "RON"] || 1;

    let computedTotalRON = 0;

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = cartItems.map((item: any) => {
      const priceRON = parsePriceToRON(item.price);
      computedTotalRON += priceRON * item.quantity;
      
      const priceInTarget = Math.round((priceRON / rate) * 100); // converting to cents

      return {
        quantity: item.quantity,
        price_data: {
          currency: targetCurrency,
          product_data: {
            name: item.name,
            images: [new URL(item.image, process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").toString()],
            metadata: { size: item.size || "Default" }
          },
          unit_amount: priceInTarget,
        },
      };
    });

    const totalAmountInTargetCents = Math.round((computedTotalRON / rate) * 100);

    // Create a pending order in Database
    const order = await prisma.order.create({
      data: {
        items: JSON.stringify(cartItems),
        totalAmount: totalAmountInTargetCents,
        currency: targetCurrency,
        paymentStatus: "pending",
      },
    });

    // Create Stripe Checkout Session
    const origin = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: 'payment',
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB', 'RO', 'DE', 'FR', 'IT', 'ES'],
      },
      metadata: {
        orderId: order.id,
      },
      payment_intent_data: {
        metadata: {
          orderId: order.id,
        },
      },
    });

    // Update order with the session ID
    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[CHECKOUT_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
