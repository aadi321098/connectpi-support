import React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalHubShell } from "@/components/legal/LegalHubShell";

export const metadata: Metadata = {
  title: "Community Guidelines — ConnectPi",
  description:
    "Official Community Guidelines for ConnectPi Web covering respectful behavior, content safety, and moderation rules.",
};

export default async function LegalCommunityGuidelinesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LegalHubShell
      activeSlug="community-guidelines"
      eyebrow="Community & Safety"
      title="Community Guidelines"
      description="Community Guidelines currently govern ConnectPi Web—keeping posts, comments, Link Pages, and community hubs safe and welcoming for all Pioneers."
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
            "Covers acceptable content, anti-spam and anti-manipulation rules, child safety protection, and creator conduct across ConnectPi Web.",
          primaryHref: "https://www.connectpi.in/community-guidelines",
          primaryLabel: "Open Community Guidelines",
          statusNote:
            "Currently published for ConnectPi Web. Additional product-specific guidelines may be added in the future.",
        },
      ]}
      summaryTitle="Core Community Standards"
      summaryPoints={[
        "Treat fellow Pioneers with respect—harassment, hate speech, impersonation, and scams are strictly prohibited.",
        "Never attempt to farm daily views, Creator Rewards, CP points, or promotional sale slots using automated scripts or multiple accounts.",
        "Report abusive content or safety concerns directly in the app or via Support.",
      ]}
      helpArticleHref="/shared/bugs-feedback/how-to-report-a-bug"
      helpArticleLabel="Report Abuse or Bugs"
    />
  );
}
