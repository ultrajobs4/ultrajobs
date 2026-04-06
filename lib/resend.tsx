import { render } from "@react-email/render";
import { Resend } from "resend";
import type { AdmissionConfirmedEmailProps } from "@/emails/AdmissionConfirmedEmail";
import { AdmissionConfirmedEmail } from "@/emails/AdmissionConfirmedEmail";
import type { CertificateReadyEmailProps } from "@/emails/CertificateReadyEmail";
import { CertificateReadyEmail } from "@/emails/CertificateReadyEmail";
import type { CommissionEarnedEmailProps } from "@/emails/CommissionEarnedEmail";
import { CommissionEarnedEmail } from "@/emails/CommissionEarnedEmail";
import type { CommissionPaidEmailProps } from "@/emails/CommissionPaidEmail";
import { CommissionPaidEmail } from "@/emails/CommissionPaidEmail";
import type { PaymentConfirmedEmailProps } from "@/emails/PaymentConfirmedEmail";
import { PaymentConfirmedEmail } from "@/emails/PaymentConfirmedEmail";
import type { WelcomeEmailProps } from "@/emails/WelcomeEmail";
import { WelcomeEmail } from "@/emails/WelcomeEmail";

const FROM = "UltraJobs <noreply@ultrajobs.pro>";

export type EmailTemplateName =
  | "welcome"
  | "admission-confirmed"
  | "payment-confirmed"
  | "commission-earned"
  | "commission-paid"
  | "certificate-ready";

type SendEmailUnion =
  | {
      to: string;
      template: "welcome";
      data: WelcomeEmailProps;
    }
  | {
      to: string;
      template: "admission-confirmed";
      data: AdmissionConfirmedEmailProps;
    }
  | {
      to: string;
      template: "payment-confirmed";
      data: PaymentConfirmedEmailProps;
    }
  | {
      to: string;
      template: "commission-earned";
      data: CommissionEarnedEmailProps;
    }
  | {
      to: string;
      template: "commission-paid";
      data: CommissionPaidEmailProps;
    }
  | {
      to: string;
      template: "certificate-ready";
      data: CertificateReadyEmailProps;
    };

export type SendEmailInput = SendEmailUnion;

export type SendEmailResult = {
  id: string | null;
};

const SUBJECTS: Record<EmailTemplateName, string> = {
  welcome: "Bienvenue dans UltraJobs ! 🎯",
  "admission-confirmed": "✅ Votre admission est confirmée !",
  "payment-confirmed": "💳 Paiement confirmé — UltraJobs",
  "commission-earned": "💰 Nouvelle commission disponible !",
  "commission-paid": "✅ Votre commission a été versée",
  "certificate-ready": "🏆 Votre certificat est prêt !",
};

function requireResendKey(): string {
  const k = process.env.RESEND_API_KEY;
  if (!k?.trim()) {
    throw new Error("Missing required environment variable: RESEND_API_KEY");
  }
  return k.trim();
}

function getResend(): Resend {
  return new Resend(requireResendKey());
}

async function renderTemplate(input: SendEmailInput): Promise<{
  subject: string;
  html: string;
}> {
  const subject = SUBJECTS[input.template];
  switch (input.template) {
    case "welcome":
      return {
        subject,
        html: await render(<WelcomeEmail {...input.data} />),
      };
    case "admission-confirmed":
      return {
        subject,
        html: await render(<AdmissionConfirmedEmail {...input.data} />),
      };
    case "payment-confirmed":
      return {
        subject,
        html: await render(<PaymentConfirmedEmail {...input.data} />),
      };
    case "commission-earned":
      return {
        subject,
        html: await render(<CommissionEarnedEmail {...input.data} />),
      };
    case "commission-paid":
      return {
        subject,
        html: await render(<CommissionPaidEmail {...input.data} />),
      };
    case "certificate-ready":
      return {
        subject,
        html: await render(<CertificateReadyEmail {...input.data} />),
      };
    default: {
      const _exhaustive: never = input;
      return _exhaustive;
    }
  }
}

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  try {
    const { subject, html } = await renderTemplate(input);
    const resend = getResend();
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: input.to,
      subject,
      html,
    });
    if (error) {
      throw new Error(error.message);
    }
    return { id: data?.id ?? null };
  } catch (e) {
    const message = e instanceof Error ? e.message : "sendEmail failed";
    throw new Error(message);
  }
}
