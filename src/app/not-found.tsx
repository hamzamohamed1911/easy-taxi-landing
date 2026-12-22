import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center px-6 py-20 text-center sm:py-28">
      <div
        aria-hidden
        className="mb-8 aspect-1091/810 w-44 bg-primary-500 sm:w-56"
        style={{
          maskImage: "url(/icons/broken-down-vehicle.png)",
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
        }}
      />
      <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
        This page isn&apos;t here
      </h1>
      <p className="mt-4 max-w-md text-lg text-text-tertiary">
        The link may be old or mistyped. The home page will get you back on the
        road.
      </p>
      <Link
        href="/"
        className={cn(buttonVariants(), "mt-8 h-12 px-7 text-base font-semibold")}
      >
        Go to the home page
      </Link>
    </div>
  );
}
