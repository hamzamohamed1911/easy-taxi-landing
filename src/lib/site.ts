/**
 * Everything the business still has to supply lives here.
 * While a `value` is null the site shows a highlighted [label] in its place.
 */
type SiteFact = { label: string; value: string | null };

export const siteFacts = {
  legalName: { label: "Legal entity name", value: null },
  registration: { label: "Commercial registration number", value: null },
  address: { label: "Registered address", value: null },
  email: { label: "Contact email", value: null },
  phone: { label: "Contact phone", value: null },
  privacyEmail: { label: "Privacy contact email", value: null },
  governingLaw: { label: "Governing law", value: null },
  courts: { label: "Competent courts", value: null },
  termsEffectiveDate: { label: "Terms effective date", value: null },
  privacyEffectiveDate: { label: "Privacy effective date", value: null },
  refundPolicy: { label: "Refund rules and time limits", value: null },
  noticePeriod: { label: "Notice period for changes", value: null },
  liabilityCap: { label: "Liability limit", value: null },
  retentionAccounts: { label: "Account data retention period", value: null },
  retentionGate: { label: "Gate record retention period", value: null },
  retentionPayments: { label: "Payment record retention period", value: null },
  hosting: { label: "Hosting provider and country", value: null },
  regulator: { label: "Data protection authority", value: null },
} satisfies Record<string, SiteFact>;

export type SiteFactKey = keyof typeof siteFacts;

export function getFact(key: SiteFactKey): SiteFact {
  return siteFacts[key];
}

/** The "Sign in" button appears once this points at the operations dashboard. */
export const dashboardUrl = process.env.NEXT_PUBLIC_DASHBOARD_URL || null;

/** Public address of this site, used for canonical and social links. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || null;

export const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#who-its-for", label: "Who it's for" },
] as const;

/** Canonical link for a page. Left out until the site address is known. */
export function canonical(path: string) {
  return siteUrl ? { canonical: path } : undefined;
}
