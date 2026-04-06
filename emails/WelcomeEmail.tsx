import { Button, Text } from "@react-email/components";
import * as React from "react";
import { emailColors, emailShell } from "./ultrajobs-chrome";

export type WelcomeEmailProps = {
  firstName: string;
  referralCode: string;
  dashboardUrl: string;
};

export function WelcomeEmail({
  firstName,
  referralCode,
  dashboardUrl,
}: WelcomeEmailProps): React.ReactElement {
  return emailShell(
    <>
      <Text style={{ color: emailColors.muted, fontSize: "16px", lineHeight: 1.6 }}>
        Bonjour {firstName},
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Bienvenue sur UltraJobs. Votre espace est prêt : bootcamps, Hub business,
        TravelBootcamps et événements premium vous attendent.
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Votre code de parrainage :{" "}
        <span style={{ color: emailColors.accent, fontWeight: 600 }}>
          {referralCode}
        </span>
      </Text>
      <Button
        href={dashboardUrl}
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
        Accéder au dashboard
      </Button>
    </>,
  );
}
