import Stripe from "stripe";
import { track } from "@vercel/analytics/server";
import { deliverStripeSession } from "@/lib/buyer-delivery";
import { syncSearchProfilesForSubscription } from "@/lib/paid-profile-access";
import {
  markStripeEventProcessing,
  updateEntitlementForSubscription,
  updateEntitlementStatusBySubscriptionId,
} from "@/lib/premium-persistence";
import { getSupabaseAdmin } from "@/lib/supabase";

async function releaseFailedStripeEvent(eventId: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { released: false, skipped: true };

  const { error } = await supabase
    .from("processed_stripe_events")
    .delete()
    .eq("id", eventId);

  if (error) throw error;
  return { released: true, skipped: false };
}

export async function handleVerifiedStripeEvent(event: Stripe.Event) {
  const idempotency = await markStripeEventProcessing(event);
  if (!idempotency.shouldProcess) {
    return { received: true, duplicate: true };
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.payment_status === "paid" || session.mode === "subscription") {
        const delivery = await deliverStripeSession(session);
        if (delivery.ok) {
          await track("premium_delivery_sent", {
            product: delivery.product,
            requestedProduct: delivery.requestedProduct,
            leadSlug: delivery.leadSlug,
          }).catch(() => undefined);
        }
      }
    }

    if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
      const subscription = event.data.object as Stripe.Subscription;
      await updateEntitlementForSubscription(
        subscription,
        event.type === "customer.subscription.deleted" ? "cancelled" : undefined,
      );
      await syncSearchProfilesForSubscription(subscription.id);
    }

    if (event.type === "invoice.payment_succeeded") {
      const invoice = event.data.object as Stripe.Invoice & { subscription?: string | Stripe.Subscription | null; billing_reason?: string };
      const subscriptionId = typeof invoice.subscription === "string" ? invoice.subscription : invoice.subscription?.id;
      // Only act on subscription renewals, not the initial checkout invoice
      if (subscriptionId && invoice.billing_reason !== "subscription_create") {
        await updateEntitlementStatusBySubscriptionId(subscriptionId, "active");
        await syncSearchProfilesForSubscription(subscriptionId);
      }
    }

    if (event.type === "invoice.payment_failed") {
      const invoice = event.data.object as Stripe.Invoice & { subscription?: string | Stripe.Subscription | null };
      const subscriptionId = typeof invoice.subscription === "string" ? invoice.subscription : invoice.subscription?.id;
      if (subscriptionId) {
        await updateEntitlementStatusBySubscriptionId(subscriptionId, "past_due");
        await syncSearchProfilesForSubscription(subscriptionId);
      }
    }

    return { received: true, duplicate: false };
  } catch (error) {
    await releaseFailedStripeEvent(event.id).catch((releaseError) => {
      console.error("[stripe-webhook] failed to release event for retry", {
        eventId: event.id,
        releaseError,
      });
    });
    throw error;
  }
}

export async function stripeWebhookResponse(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return Response.json(
      { error: "Stripe webhook is not configured." },
      { status: 503, headers: { "cache-control": "no-store", "retry-after": "300" } },
    );
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const signature = request.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "Missing signature" }, { status: 400 });

  try {
    const event = stripe.webhooks.constructEvent(await request.text(), signature, process.env.STRIPE_WEBHOOK_SECRET);
    const result = await handleVerifiedStripeEvent(event);
    return Response.json(result);
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Webhook failed" }, { status: 400 });
  }
}
