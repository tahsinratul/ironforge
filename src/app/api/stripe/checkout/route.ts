import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  try {
    // Check logged-in user
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized. Please login first." },
        { status: 401 },
      );
    }

    // Read plan ID
    const body = await req.json();
    const planId = body?.planId;

    if (!planId || typeof planId !== "string") {
      return NextResponse.json(
        { error: "Invalid membership plan." },
        { status: 400 },
      );
    }

    // Find active plan
    const plan = await prisma.membershipPlan.findFirst({
      where: {
        id: planId,
        active: true,
      },
    });

    if (!plan) {
      return NextResponse.json(
        { error: "Membership plan not found." },
        { status: 404 },
      );
    }

    // Check membership
    let member = await prisma.member.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    if (!member) {
      member = await prisma.member.create({
        data: {
          userId: session.user.id,
        },
      });
    }

    // Create pending subscription
    const subscription = await prisma.subscription.create({
      data: {
        memberId: member.id,
        planId: plan.id,
        status: "PENDING",
      },
    });

    // Create Stripe checkout
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

    if (!appUrl) {
      throw new Error("NEXT_PUBLIC_APP_URL is not configured.");
    }

    const checkout = await stripe.checkout.sessions.create({
      mode: "payment",

      customer_email: session.user.email,

      success_url: `${appUrl}/dashboard/member?payment=success`,

      cancel_url: `${appUrl}/membership?payment=cancelled`,

      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: plan.price,
            product_data: {
              name: `IRONFORGE ${plan.name} membership`,
              description: plan.description,
            },
          },
        },
      ],

      metadata: {
        userId: session.user.id,
        subscriptionId: subscription.id,
        planId: plan.id,
      },
    });

    // Save payment record
    await prisma.payment.create({
      data: {
        userId: session.user.id,
        subscriptionId: subscription.id,
        amount: plan.price,
        stripeSessionId: checkout.id,
      },
    });

    return NextResponse.json({
      url: checkout.url,
    });
  } catch (error) {
    console.error("STRIPE CHECKOUT ERROR:", error);

    return NextResponse.json(
      { error: "Unable to start checkout. Please try again." },
      { status: 500 },
    );
  }
}
