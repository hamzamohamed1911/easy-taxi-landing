"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  links: readonly { href: string; label: string }[];
  signInUrl: string | null;
};

export function MobileNav({ links, signInUrl }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            className="size-10 lg:hidden"
            aria-label="Open menu"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col px-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              className="rounded-lg px-2 py-3 text-lg font-medium text-text-primary hover:bg-primary-50"
            >
              {label}
            </Link>
          ))}
        </nav>
        {signInUrl && (
          <a
            href={signInUrl}
            className={cn(
              buttonVariants(),
              "m-4 mt-auto h-12 text-base font-semibold",
            )}
          >
            Sign in
          </a>
        )}
      </SheetContent>
    </Sheet>
  );
}
