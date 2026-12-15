import React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalHubShell } from "@/components/legal/LegalHubShell";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — ConnectPi",
  description:
    "Official Refund Policy for ConnectPi Plans, CP Shop Basic passes, Upgrades, Coupons, Google Play billing, and Marketplace Escrow.",
};

export default async function LegalRefundPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LegalHubShell
      activeSlug="refund-policy"
      eyebrow="Legal & Billing"
      title="Refund & Cancellation Policy"
      description="Official policy on 7-day remaining-days pro-rata refunds, Android Google Play purchases, non-refundable Upgrades and CP Shop coupons, and Marketplace escrow."
      lastUpdated="December 15, 2026"
      cards={[
        {
          id: "web",
          productName: "ConnectPi Web & App Billing",
          domainLabel: "www.connectpi.in",
          initial: "W",
          accent: "#5B2FC9",
          tint: "#EFE9FF",
          description:
            "Full refund and cancellation terms covering Plus/Pro Pi & Wallet orders, CP Shop Basic 1M/2M passes, Upgrades, Coupons, and Google Play orders.",
          primaryHref: "https://www.connectpi.in/refund-policy",
          primaryLabel: "Open Official Refund Policy",
        },
      ]}
      summaryTitle="Refund Rules at a Glance"
      summaryPoints={[
        "7-Calendar-Day Remaining-Days Refund: Plus, Pro, and CP Shop Basic passes qualify for a pro-rata refund on unused days when requested within 7 days via contact@connectpi.in.",
        "No Refunds on Plan Upgrades or CP Shop Coupons: Tier upgrades on /plans/upgrade and 15% / 30% / 50% discount coupons in /shop are final and non-refundable.",
        "Google Play Billing: Request within 48 hours via Google Play Order History or within 7 days via ConnectPi Support with your GPA order number.",
      ]}
      helpArticleHref="/shared/billing-refunds-policies/refund-and-cancellation-guide"
      helpArticleLabel="Read Help Center Refund Guide"
    />
  );
}
