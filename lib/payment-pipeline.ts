import { applyGatewayPaymentWebhook } from "@/lib/xano";
import { sendEmail } from "@/lib/resend";
import { syncZohoBooksInvoicePlaceholder } from "@/lib/zoho-books-placeholder";

type PipelineContext = {
  reference: string;
  provider: "paystack" | "wave";
  email?: string;
  amountFcfa?: number;
  externalEvent?: string;
  metadata?: Record<string, string | number | boolean | null>;
};

function firstNameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "UltraJobs";
  const part = local.split(/[._-]/)[0] ?? local;
  return part.length > 0 ? part.charAt(0).toUpperCase() + part.slice(1) : "UltraJobs";
}

export async function runGatewayPaymentSuccessPipeline(
  ctx: PipelineContext,
): Promise<void> {
  try {
    await applyGatewayPaymentWebhook({
      reference: ctx.reference,
      provider: ctx.provider,
      status: "succeeded",
      email: ctx.email,
      amountFcfa: ctx.amountFcfa,
      externalEvent: ctx.externalEvent,
      metadata: ctx.metadata,
    });
  } catch (e) {
    console.error("[UltraJobs] Xano gateway webhook (success)", e);
  }

  try {
    syncZohoBooksInvoicePlaceholder(ctx.reference);
  } catch (e) {
    console.error("[UltraJobs] Zoho placeholder", e);
  }

  if (ctx.email) {
    try {
      const firstName = firstNameFromEmail(ctx.email);
      await sendEmail({
        to: ctx.email,
        template: "payment-confirmed",
        data: {
          firstName,
          programName: "Votre programme UltraJobs",
          amountFcfa: ctx.amountFcfa ?? 0,
          invoiceUrl: `${process.env.NEXT_PUBLIC_APP_URL ?? "https://ultrajobs.pro"}/dashboard/payments`,
        },
      });
    } catch (e) {
      console.error("[UltraJobs] payment-confirmed email", e);
    }
  }
}

export async function runGatewayPaymentFailedPipeline(
  ctx: PipelineContext,
): Promise<void> {
  try {
    await applyGatewayPaymentWebhook({
      reference: ctx.reference,
      provider: ctx.provider,
      status: "failed",
      email: ctx.email,
      amountFcfa: ctx.amountFcfa,
      externalEvent: ctx.externalEvent,
      metadata: ctx.metadata,
    });
  } catch (e) {
    console.error("[UltraJobs] Xano gateway webhook (failed)", e);
  }
}

export async function runGatewayPaymentRefundedPipeline(
  ctx: PipelineContext,
): Promise<void> {
  try {
    await applyGatewayPaymentWebhook({
      reference: ctx.reference,
      provider: ctx.provider,
      status: "refunded",
      email: ctx.email,
      amountFcfa: ctx.amountFcfa,
      externalEvent: ctx.externalEvent,
      metadata: ctx.metadata,
    });
  } catch (e) {
    console.error("[UltraJobs] Xano gateway webhook (refunded)", e);
  }
}
