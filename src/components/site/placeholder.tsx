import type { ReactNode } from "react";

/** Highlighted text for something the business still has to supply or confirm. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark
      data-placeholder
      className="rounded-md bg-warning-100 box-decoration-clone px-1.5 py-0.5 font-medium text-warning-800"
    >
      [{children}]
    </mark>
  );
}
