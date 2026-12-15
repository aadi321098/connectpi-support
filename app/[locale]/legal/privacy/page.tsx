import React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalHubShell } from "@/components/legal/LegalHubShell";

export const metadata: Metadata = {
  title: "Privacy Policy — ConnectPi Web, App & Rushbox",
  description:
    "Official Privacy Policy links for ConnectPi Web (www.connectpi.in), ConnectPi Mobile App, and Rushbox (rushbox.in).",
};

export default async function LegalPrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LegalHubShell
      activeSlug="privacy"
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      description="Review how account credentials, subscriptions, Link Page analytics, and safety data are handled across ConnectPi Web, ConnectPi Mobile App, and Rushbox."
      lastUpdated="December 15, 2026"
      cards={[
        {
          id: "web",
          productName: "ConnectPi Web",
          domainLabel: "www.connectpi.in",
          initial: "W",
          accent: "#5B2FC9",
          tint: "#EFE9FF",
          description:
            "Covers ConnectPi social accounts, Subscription v2 ledgers, CP Shop redemptions, post retention, and CP Studio analytics.",
          primaryHref: "https://www.connectpi.in/privacy-policy",
          primaryLabel: "Open Web Privacy Policy",
        },
        {
          id: "app",
          productName: "ConnectPi Mobile App",
          domainLabel: "app.connectpi.in",
          initial: "A",
          accent: "#0F6B63",
          tint: "#DDF3F0",
          description:
            "Governs Android app sessions, push notification tokens, Google Play in-app billing records, and mobile profile access.",
          primaryHref: "https://app.connectpi.in/privacy",
          primaryLabel: "Open App Privacy Policy",
          secondaryLinks: [
            { label: "App Deep Link", href: "connectpi://privacy", isCode: true },
            {
              label: "Web Policy Mirror",
              href: "https://www.connectpi.in/privacy-policy",
            },
          ],
        },
        {
          id: "rushbox",
          productName: "Rushbox",
          domainLabel: "rushbox.in",
          initial: "R",
          accent: "#8A4B00",
          tint: "#FFEBC7",
          description:
            "Covers gameplay scores, ad-reward verification, leaderboard nicknames, and session integrity on Rushbox.",
          primaryHref: "https://rushbox.in/privacy",
          primaryLabel: "Open Rushbox Privacy Policy",
        },
      ]}
      summaryTitle="Core Privacy Principles Across All ConnectPi Products"
      summaryPoints={[
        "Zero passphrase storage: ConnectPi never asks for or stores your 24-word Pi Network seed passphrase.",
        "CP Profile Studio Link Pages record only aggregate analytics (views, clicks, country, device class, referrer) with zero visitor IPs.",
        "Deleted posts enter a restricted grace buffer (20–30 days*, or up to 90 days* for shared/reposted threads) before permanent removal.",
      ]}
      helpArticleHref="/shared/safety-privacy/privacy-overview"
      helpArticleLabel="Read Privacy Help Guide"
    />
  );
}
