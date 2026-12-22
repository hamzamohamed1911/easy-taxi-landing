import { Placeholder } from "@/components/site/placeholder";
import { getFact, type SiteFactKey } from "@/lib/site";

/** A business detail from `lib/site.ts`, or a highlighted placeholder until it is filled in. */
export function Fact({ name }: { name: SiteFactKey }) {
  const { label, value } = getFact(name);

  return value ?? <Placeholder>{label}</Placeholder>;
}
