import { Button, Text } from "@react-email/components";
import * as React from "react";
import { emailColors, emailShell } from "./ultrajobs-chrome";

export type AdmissionConfirmedEmailProps = {
  firstName: string;
  programName: string;
  startDate: string;
  paymentUrl: string;
};

export function AdmissionConfirmedEmail({
  firstName,
  programName,
  startDate,
  paymentUrl,
}: AdmissionConfirmedEmailProps): React.ReactElement {
  return emailShell(
    <>
      <Text style={{ color: emailColors.muted, fontSize: "16px", lineHeight: 1.6 }}>
        Bonjour {firstName},
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Votre admission au programme <strong>{programName}</strong> est confirmée.
        La session démarre le <strong>{startDate}</strong>.
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Finalisez votre inscription en réglant les frais via le lien sécurisé ci-dessous.
      </Text>
      <Button
        href={paymentUrl}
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
        Payer en ligne
      </Button>
    </>,
  );
}
