import React from "react";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/nav/Breadcrumb";
import { Card } from "@/components/ui/Card";
import {
  ExternalLink,
  ShieldCheck,
  FileText,
  Scale,
  RotateCcw,
  ArrowRight,
  Smartphone,
} from "lucide-react";

export type LegalSlug = "privacy" | "terms" | "refund-policy" | "community-guidelines";

export interface LegalProductCard {
  id: string;
  productName: string;
  domainLabel: string;
  initial: string;
  accent: string;
  tint: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryLinks?: Array<{
    label: string;
    href: string;
    isCode?: boolean;
  }>;
  statusNote?: string;
}

interface LegalHubShellProps {
  activeSlug: LegalSlug;
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  cards: LegalProductCard[];
  summaryTitle: string;
  summaryPoints: string[];
  helpArticleHref?: string;
  helpArticleLabel?: string;
}

const LEGAL_TABS: Array<{ slug: LegalSlug; label: string; href: string }> = [
  { slug: "privacy", label: "Privacy Policy", href: "/legal/privacy" },
  { slug: "terms", label: "Terms of Service", href: "/legal/terms" },
  { slug: "refund-policy", label: "Refund Policy", href: "/legal/refund-policy" },
  {
    slug: "community-guidelines",
    label: "Community Guidelines",
    href: "/legal/community-guidelines",
  },
];

function getTabIcon(slug: LegalSlug) {
  switch (slug) {
    case "privacy":
      return <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "terms":
      return <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "refund-policy":
      return <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case "community-guidelines":
      return <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
}

export function LegalHubShell({
  activeSlug,
  eyebrow,
  title,
  description,
  lastUpdated,
  cards,
  summaryTitle,
  summaryPoints,
  helpArticleHref,
  helpArticleLabel,
}: LegalHubShellProps) {
  const breadcrumbs = [
    { label: "Help Center", href: "/" },
    { label: "Legal" },
    { label: title },
  ];

  return (
    <div className="w-full pb-16 safe-padding-inline">
      {/* Hero Section */}
      <section className="w-full py-8 md:py-12 border-b border-border bg-surface-tint/60 mb-8">
        <Container>
          <Breadcrumb items={breadcrumbs} />

          <div className="max-w-3xl mt-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-brand">
              {getTabIcon(activeSlug)}
              {eyebrow}
            </span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-ink">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {description}
            </p>
            <div className="text-xs text-ink-muted">
              Last updated: <span className="font-semibold text-ink">{lastUpdated}</span>
            </div>
          </div>

          {/* Quick Legal Navigation Tabs */}
          <nav
            aria-label="Legal documents navigation"
            className="mt-6 flex flex-wrap gap-2"
          >
            {LEGAL_TABS.map((tab) => {
              const active = tab.slug === activeSlug;
              return (
                <Link
                  key={tab.slug}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-r-lg bg-brand text-white text-xs sm:text-sm font-semibold shadow-xs"
                      : "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-r-lg bg-surface text-ink border border-border hover:border-brand/50 hover:text-brand text-xs sm:text-sm font-medium transition-colors"
                  }
                >
                  {getTabIcon(tab.slug)}
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </Container>
      </section>

      <Container>
        <div className="space-y-8">
          {/* Product Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => (
              <Card
                key={card.id}
                className="p-6 flex flex-col justify-between gap-5 hover:border-brand/40 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-11 h-11 rounded-r-lg flex items-center justify-center font-heading font-bold text-base shrink-0"
                        style={{ backgroundColor: card.tint, color: card.accent }}
                        aria-hidden="true"
                      >
                        {card.initial}
                      </span>
                      <div>
                        <h2 className="font-heading font-bold text-lg text-ink">
                          {card.productName}
                        </h2>
                        <span className="text-xs font-medium text-ink-muted">
                          {card.domainLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-ink-body leading-relaxed">
                    {card.description}
                  </p>

                  {card.secondaryLinks && card.secondaryLinks.length > 0 && (
                    <div className="rounded-r-lg border border-border bg-surface-muted/50 p-3 space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                        <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Direct App &amp; Deep Links</span>
                      </div>
                      <ul className="space-y-1.5 text-xs">
                        {card.secondaryLinks.map((sec) => (
                          <li key={sec.href}>
                            {sec.isCode ? (
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-ink-muted">{sec.label}:</span>
                                <code className="px-1.5 py-0.5 rounded bg-surface border border-border text-ink font-mono text-[11px]">
                                  {sec.href}
                                </code>
                              </div>
                            ) : (
                              <a
                                href={sec.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-brand hover:underline"
                              >
                                <span>{sec.label}</span>
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {card.statusNote && (
                    <p className="text-xs text-ink-muted italic">{card.statusNote}</p>
                  )}
                </div>

                <a
                  href={card.primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-r-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold transition-colors"
                >
                  <span>{card.primaryLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </Card>
            ))}
          </div>

          {/* Key Highlights & Security Notice */}
          <Card className="p-6 sm:p-8 bg-surface">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <h2 className="font-heading font-bold text-xl text-ink">
                  {summaryTitle}
                </h2>
                <ul className="list-disc list-inside space-y-1.5 text-sm text-ink-body leading-relaxed">
                  {summaryPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0 md:min-w-[240px]">
                {helpArticleHref && helpArticleLabel && (
                  <Link
                    href={helpArticleHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-r-lg border border-brand text-brand hover:bg-surface-tint text-sm font-semibold transition-colors"
                  >
                    <span>{helpArticleLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-r-lg border border-border text-ink hover:border-brand/50 hover:text-brand text-sm font-semibold transition-colors"
                >
                  <span>Contact Support</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}
