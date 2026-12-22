import Image from "next/image";
import Link from "next/link";

import { navLinks } from "@/lib/site";

const linkClassName =
  "inline-block rounded-sm py-1.5 text-text-secondary underline-offset-4 outline-none hover:text-primary-500 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50";

const legalLinks = [
  { href: "/terms", label: "Terms and conditions" },
  { href: "/privacy", label: "Privacy policy" },
];

function LinkList({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-2 font-semibold text-text-primary">{title}</h2>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={linkClassName}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="mx-auto grid max-w-330 gap-10 px-5 py-14 text-sm sm:grid-cols-2 sm:px-8 lg:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Image
            src="/images/main-logo.png"
            alt="Easy Taxi"
            width={523}
            height={414}
            sizes="112px"
            className="h-auto w-24 dark:hue-rotate-180 dark:invert"
          />
          <p className="mt-5 max-w-xs text-text-tertiary">
            Airport taxi queues, dispatch and wallets in one system.
          </p>
        </div>
        <LinkList title="Explore" links={navLinks} />
        <LinkList title="Legal" links={legalLinks} />
      </div>
      <div className="mx-auto max-w-330 px-5 pb-8 text-sm leading-7 text-text-tertiary sm:px-8">
        <p className="border-t border-border-subtle pt-6">
          © {new Date().getFullYear()} Easy Taxi
        </p>
      </div>
    </footer>
  );
}
