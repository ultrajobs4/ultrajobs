import { Button, Text } from "@react-email/components";
import * as React from "react";
import { emailColors, emailShell } from "./ultrajobs-chrome";

export type PaymentConfirmedEmailProps = {
  firstName: string;
  programName: string;
  amountFcfa: number;
  invoiceUrl: string;
};

function formatFcfa(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function PaymentConfirmedEmail({
  firstName,
  programName,
  amountFcfa,
  invoiceUrl,
}: PaymentConfirmedEmailProps): React.ReactElement {
  return emailShell(
    <>
      <Text style={{ color: emailColors.muted, fontSize: "16px", lineHeight: 1.6 }}>
        Bonjour {firstName},
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Nous avons bien reçu votre paiement de{" "}
        <strong>{formatFcfa(amountFcfa)} FCFA</strong> pour le programme{" "}
        <strong>{programName}</strong>.
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Votre facture et le détail sont disponibles dans votre espace.
      </Text>
      <Button
        href={invoiceUrl}
        style={{
          backgroundColor: emailColors.accent,
          color: "#ffffff",
          padding: "12px 24px",
          borderRadius: "8px",
          fontWeight: 600,
          textDecoration: "none",
          display: "inline-block",
          marginTop: "16px",
        }}
      >
        Voir la facture
      </Button>
    </>,
  );
}
