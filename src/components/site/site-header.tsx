import Link from "next/link";

import { Logo } from "@/components/site/logo";
import { MobileNav } from "@/components/site/mobile-nav";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { dashboardUrl, navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="glass-panel mx-auto flex h-16 max-w-7xl items-center gap-4 rounded-full bg-(--glass-bg-strong)! pr-3 pl-5">
        <Logo />
        <nav
          aria-label="Main"
          className="mx-auto hidden items-center gap-1 lg:flex"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "h-10 px-4 text-text-secondary",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:gap-2">
          <ThemeToggle />
          {dashboardUrl && (
            <a
              href={dashboardUrl}
              className={cn(
                buttonVariants(),
                "hidden h-10 px-5 font-semibold sm:inline-flex",
              )}
            >
              Sign in
            </a>
          )}
          <MobileNav links={navLinks} signInUrl={dashboardUrl} />
        </div>
      </div>
    </header>
  );
}
