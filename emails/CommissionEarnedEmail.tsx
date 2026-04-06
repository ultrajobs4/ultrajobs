import { Text } from "@react-email/components";
import * as React from "react";
import { emailColors, emailShell } from "./ultrajobs-chrome";

export type CommissionEarnedEmailProps = {
  firstName: string;
  amountFcfa: number;
  programSold: string;
  payoutDate: string;
};

function formatFcfa(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function CommissionEarnedEmail({
  firstName,
  amountFcfa,
  programSold,
  payoutDate,
}: CommissionEarnedEmailProps): React.ReactElement {
  return emailShell(
    <>
      <Text style={{ color: emailColors.muted, fontSize: "16px", lineHeight: 1.6 }}>
        Bonjour {firstName},
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Une nouvelle commission de{" "}
        <strong style={{ color: emailColors.accent }}>
          {formatFcfa(amountFcfa)} FCFA
        </strong>{" "}
        est disponible suite à la vente du programme <strong>{programSold}</strong>.
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Versement estimé : <strong>{payoutDate}</strong>. Consultez votre dashboard
        pour le suivi et les modalités de retrait.
      </Text>
    </>,
  );
}
