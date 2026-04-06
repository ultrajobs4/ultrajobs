import { Text } from "@react-email/components";
import * as React from "react";
import { emailColors, emailShell } from "./ultrajobs-chrome";

export type CommissionPaidEmailProps = {
  firstName: string;
  amountFcfa: number;
  payoutReference: string;
};

function formatFcfa(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function CommissionPaidEmail({
  firstName,
  amountFcfa,
  payoutReference,
}: CommissionPaidEmailProps): React.ReactElement {
  return emailShell(
    <>
      <Text style={{ color: emailColors.muted, fontSize: "16px", lineHeight: 1.6 }}>
        Bonjour {firstName},
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Votre commission de <strong>{formatFcfa(amountFcfa)} FCFA</strong> a été
        versée avec succès.
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Référence de paiement :{" "}
        <span style={{ color: emailColors.accent, fontWeight: 600 }}>
          {payoutReference}
        </span>
      </Text>
    </>,
  );
}
