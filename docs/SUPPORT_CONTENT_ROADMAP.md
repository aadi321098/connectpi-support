# ConnectPi Support Content Roadmap

Master checklist for adding Membership v2, Upgrade & Extend, CP Shop, Creator Rewards, CP Profile Studio, and Billing/Refund articles to `support.connectpi.in`.

> Check off items (`[x]`) one by one as each article passes `npm run validate:content`, `npm run check:links`, and `npm run typecheck`.

---

## A. `connectpi-web` — New Categories & Articles

### 1. Category: `plans-memberships` (*Plans, Upgrades & Billing*)
- [x] **A.1.1** `content/en/connectpi-web/plans-memberships/plans-overview-and-checkout.mdx` — *Connect Pi Membership Plans (Basic, Plus & Pro) & Checkout*
- [x] **A.1.2** `content/en/connectpi-web/plans-memberships/upgrade-your-plan.mdx` — *How Plan Upgrades Work (Basic → Plus/Pro & Plus → Pro)*
- [x] **A.1.3** `content/en/connectpi-web/plans-memberships/extend-your-membership.mdx` — *How to Extend Your Plus or Pro Membership*

### 2. Category: `cp-shop-and-rewards` (*CP Shop, Coupons & Rewards*)
- [x] **A.2.1** `content/en/connectpi-web/cp-shop-and-rewards/cp-shop-coupons-and-basic.mdx` — *Using CP Shop: Discount Coupons & Basic Membership*
- [x] **A.2.2** `content/en/connectpi-web/cp-shop-and-rewards/daily-checkin-and-cp-points.mdx` — *Earning CP Points (Daily Check-In, Streaks & History)*
- [x] **A.2.3** `content/en/connectpi-web/cp-shop-and-rewards/creator-rewards-and-pi-claim.mdx` — *Creator Rewards & Claiming Pi from Post Views*

### 3. Category: `profile-card-and-studio` (*Profile Card & CP Profile Studio*)
- [x] **A.3.1** `content/en/connectpi-web/profile-card-and-studio/profile-card-and-cp-studio.mdx` — *Activating Your 1 π Profile Card & Using CP Profile Studio*

---

## B. `shared` — Cross-Platform Billing & Payments

### 4. Category: `billing-refunds-policies` (*Billing, Refunds & Policies*)
- [x] **B.1.1** `content/en/shared/billing-refunds-policies/refund-and-cancellation-guide.mdx` — *Refund & Cancellation Rules (7-Day Pro-Rata, Google Play & Non-Refundables)*
- [x] **B.1.2** `content/en/shared/billing-refunds-policies/troubleshooting-stuck-pi-payments.mdx` — *Troubleshooting Pending or Stuck Pi Payments*

---

## C. Cleanup (Existing Articles)
- [x] **C.1** Clean `[PLACEHOLDER]` in `content/en/connectpi-web/getting-started/create-your-profile.mdx`
- [x] **C.2** Clean `[PLACEHOLDER]` in `content/en/shared/safety-privacy/privacy-overview.mdx`
- [x] **C.3** Update `public/search-index.en.json` & re-run `npm run validate:content`, `npm run check:links`, `npm run typecheck`, and `npm run audit:placeholders`
