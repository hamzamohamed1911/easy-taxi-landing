import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <Image
        src="/icons/logo-mark.png"
        alt=""
        width={396}
        height={282}
        sizes="48px"
        loading="eager"
        className="h-8 w-auto dark:hue-rotate-180 dark:invert"
      />
      <span className="text-lg font-bold tracking-tight text-text-primary">
        Easy Taxi
      </span>
    </Link>
  );
}
