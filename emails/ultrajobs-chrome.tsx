import { Hr, Link, Section, Text } from "@react-email/components";
import * as React from "react";

const bg = "#1E1E22";
const accent = "#FF1F6D";
const muted = "#D9D9D9";

export function UltraJobsLogo(): React.ReactElement {
  return (
    <Text
      style={{
        margin: "0 0 24px",
        fontSize: "22px",
        fontWeight: 700,
        color: muted,
        letterSpacing: "-0.02em",
      }}
    >
      <span style={{ color: accent }}>Ultra</span>Jobs
    </Text>
  );
}

export function UltraJobsFooter(): React.ReactElement {
  return (
    <>
      <Hr style={{ borderColor: "#333338", margin: "32px 0" }} />
      <Text style={{ color: "#9a9aa3", fontSize: "12px", margin: "0" }}>
        UltraJobs — plateforme premium internationale.
        <br />
        <Link href="mailto:contact@ultrajobs.pro" style={{ color: accent }}>
          contact@ultrajobs.pro
        </Link>
        {" · "}
        <Link href="https://ultrajobs.pro" style={{ color: accent }}>
          ultrajobs.pro
        </Link>
      </Text>
    </>
  );
}

export function emailShell(content: React.ReactNode): React.ReactElement {
  return (
    <Section
      style={{
        backgroundColor: bg,
        padding: "32px 24px",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <UltraJobsLogo />
      {content}
      <UltraJobsFooter />
    </Section>
  );
}

export const emailColors = { bg, accent, muted };
