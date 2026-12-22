"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Wait before appearing, in milliseconds. */
  delay?: number;
};

/**
 * Fades its content in the first time it scrolls into view, and starts the
 * `motion-*` animations inside it. The server sends the content visible, so
 * nothing is lost without JavaScript or with reduced motion.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      // Already seen or on screen: leave it alone instead of making it blink.
      element.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }

    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      // The tall top margin also shows sections that a jump link went past.
      { rootMargin: "100000px 0px -12% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
