import type { Metadata } from "next";

import { Audiences } from "@/components/site/audiences";
import { Features } from "@/components/site/features";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: canonical("/"),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <Audiences />
    </>
  );
}
