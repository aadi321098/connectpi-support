import React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalHubShell } from "@/components/legal/LegalHubShell";

export const metadata: Metadata = {
  title: "Terms of Service — ConnectPi Web, App & Rushbox",
  description:
    "Official Terms of Service links for ConnectPi Web (www.connectpi.in), ConnectPi Mobile App, and Rushbox (rushbox.in).",
};

export default async function LegalTermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LegalHubShell
      activeSlug="terms"
      eyebrow="Legal & Terms"
      title="Terms of Service"
      description="Access the official Terms of Service governing ConnectPi Web, ConnectPi Mobile App, and Rushbox—including subscriptions, CP Shop, upgrades, and Marketplace escrow."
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
            "Full terms covering Basic, Plus & Pro memberships, 10-minute checkout rate locks, Upgrades, CP Shop, Creator Rewards, and Marketplace Escrow.",
          primaryHref: "https://www.connectpi.in/terms-of-service",
          primaryLabel: "Open Web Terms of Service",
        },
        {
          id: "app",
          productName: "ConnectPi Mobile App",
          domainLabel: "app.connectpi.in",
          initial: "A",
          accent: "#0F6B63",
          tint: "#DDF3F0",
          description:
            "Terms for using the ConnectPi Android app, mobile authentication, notifications, and Google Play billing.",
          primaryHref: "https://app.connectpi.in/terms",
          primaryLabel: "Open App Terms of Service",
          secondaryLinks: [
            { label: "App Deep Link", href: "connectpi://terms", isCode: true },
            {
              label: "Web Terms Mirror",
              href: "https://www.connectpi.in/terms-of-service",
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
            "Fair-play rules, virtual rewards, anti-cheat policies, and gameplay terms for Rushbox.",
          primaryHref: "https://rushbox.in/terms",
          primaryLabel: "Open Rushbox Terms",
        },
      ]}
      summaryTitle="Key Highlights"
      summaryPoints={[
        "Eligible plan purchases (Plus, Pro, and CP Shop Basic passes) carry a 7-calendar-day pro-rata remaining-days refund window.",
        "Plan Upgrades (/plans/upgrade) and redeemed CP Shop discount coupons are irreversible and non-refundable.",
        "Marketplace escrow funds released via buyer confirmation ('Mark as Complete') are final and cannot be reversed.",
      ]}
      helpArticleHref="/connectpi-web/plans-memberships/plans-overview-and-checkout"
      helpArticleLabel="View Plans & Billing Guide"
    />
  );
}
