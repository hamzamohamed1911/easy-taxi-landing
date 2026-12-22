import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const order = (index: number) => ({ "--i": index }) as CSSProperties;

/*
 * The road from the logo, drawn along the edge of the photo. Coordinates are
 * fractions of the photo's box, so the photo edge and the road always match.
 */
const roads = [
  {
    id: "hero-road-across",
    edge: "M-0.1 0.2 C0.3 -0.04 0.6 0.36 1.1 0.08",
    corner: "L1.1 1 L-0.1 1 Z",
    width: 40,
    className: "lg:hidden",
  },
  {
    id: "hero-road-down",
    edge: "M0.36 -0.1 C0 0.3 0.44 0.62 0.08 1.1",
    corner: "L1 1.1 L1 -0.1 Z",
    width: 68,
    className: "hidden lg:block",
  },
];

function RoadPhoto() {
  return (
    <div className="motion-arrive relative [--arrive:translateY(12%)] lg:[--arrive:translateX(14%)] h-80 sm:h-112 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
      <svg aria-hidden className="absolute size-0">
        <defs>
          {roads.map(({ id, edge, corner }) => (
            <clipPath key={id} id={id} clipPathUnits="objectBoundingBox">
              <path d={`${edge} ${corner}`} />
            </clipPath>
          ))}
        </defs>
      </svg>
      <div className="absolute inset-0 overflow-hidden [clip-path:url(#hero-road-across)] lg:[clip-path:url(#hero-road-down)]">
        <Image
          src="/images/airport.jpg"
          alt="A long row of teal airport taxis parked under shade canopies"
          fill
          preload
          sizes="(min-width: 1024px) 85vw, 100vw"
          className="motion-settle object-cover object-[80%_70%] lg:object-right"
        />
      </div>
      {roads.map(({ id, edge, width, className }) => (
        <svg
          key={id}
          aria-hidden
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          fill="none"
          className={cn(
            "absolute inset-0 size-full overflow-visible",
            className,
          )}
        >
          <path
            d={edge}
            stroke="#014f49"
            strokeWidth={width}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={edge}
            stroke="#ffffff"
            strokeWidth={width / 13}
            strokeDasharray="22 18"
            vectorEffect="non-scaling-stroke"
            className="motion-flow"
          />
        </svg>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="px-3 pt-4 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand text-white lg:flex lg:h-[calc(100svh-7rem)] lg:max-h-200 lg:min-h-136 lg:items-center">
        <div className="relative z-10 px-6 pt-12 pb-8 sm:px-12 sm:pt-16 lg:w-[47%] lg:py-12 lg:pr-0 lg:pl-14">
          <h1 className="motion-rise text-[3.25rem] leading-[0.98] font-bold tracking-[-0.035em] sm:text-7xl lg:text-6xl xl:text-[5.25rem]">
            The right taxi,
            <br />
            at the right
            <br />
            terminal
          </h1>
          <p
            style={order(1)}
            className="motion-rise mt-6 max-w-md text-lg text-pretty leading-relaxed text-white lg:max-w-sm xl:max-w-md xl:text-xl xl:leading-relaxed"
          >
            Easy Taxi reads plates at the gate, keeps every queue in order and
            sends the next taxi where it&apos;s needed.
          </p>
          <div
            style={order(2)}
            className="motion-rise mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/#how-it-works"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "h-13 bg-[#ffffff] px-5.5 text-base sm:px-7 font-semibold text-[#014f49] hover:bg-[#e5f6ee] hover:text-[#014f49] focus-visible:ring-[#ffffff]/60 dark:hover:bg-[#e5f6ee]",
              )}
            >
              See how it works
            </Link>
            <Link
              href="/#features"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "h-13 border-[#ffffff]/70 px-5.5 text-base sm:px-7 font-semibold text-white hover:bg-[#ffffff]/15 hover:text-white focus-visible:ring-[#ffffff]/60 dark:hover:bg-[#ffffff]/15",
              )}
            >
              Features
            </Link>
          </div>
        </div>
        <RoadPhoto />
      </div>
    </section>
  );
}
