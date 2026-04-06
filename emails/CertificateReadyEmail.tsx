import { Button, Text } from "@react-email/components";
import * as React from "react";
import { emailColors, emailShell } from "./ultrajobs-chrome";

export type CertificateReadyEmailProps = {
  firstName: string;
  programName: string;
  certificateUrl: string;
};

export function CertificateReadyEmail({
  firstName,
  programName,
  certificateUrl,
}: CertificateReadyEmailProps): React.ReactElement {
  return emailShell(
    <>
      <Text style={{ color: emailColors.muted, fontSize: "16px", lineHeight: 1.6 }}>
        Félicitations {firstName},
      </Text>
      <Text style={{ color: emailColors.muted, fontSize: "15px", lineHeight: 1.65 }}>
        Votre certificat pour le programme <strong>{programName}</strong> est prêt
        au téléchargement.
      </Text>
      <Button
        href={certificateUrl}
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
        Télécharger le certificat
      </Button>
    </>,
  );
}
