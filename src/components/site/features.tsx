import {
  ArrowDownLeft,
  ArrowUpRight,
  CarFront,
  Cctv,
  Check,
  CircleParking,
  Navigation,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { Reveal } from "@/components/site/reveal";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const order = (index: number) => ({ "--i": index }) as CSSProperties;

function Feature({
  title,
  text,
  className,
  delay,
  children,
}: {
  title: string;
  text: string;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <Reveal className={className} delay={delay}>
      <Card className="h-full justify-between gap-8 rounded-[1.75rem] bg-white! p-6 text-base ring-0 transition-transform duration-300 ease-out sm:p-8 motion-safe:hover:-translate-y-1.5">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-text-primary">
            {title}
          </h3>
          <p className="mt-2 max-w-lg leading-relaxed text-text-secondary">
            {text}
          </p>
        </div>
        {/* Decorative; the text above carries the meaning. */}
        <div aria-hidden>{children}</div>
      </Card>
    </Reveal>
  );
}

const gateChecks = ["Taxi is active", "Driver is assigned", "Wallet is ready"];

function GateIllustration() {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-primary-50 p-5 sm:flex-row sm:items-center sm:gap-8 sm:p-6">
      <div className="flex items-center gap-4">
        <Cctv className="size-9 text-primary-500" strokeWidth={1.75} />
        <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-2xl border-2 border-primary-200 text-primary-500">
          <CarFront className="size-12" strokeWidth={1.5} />
          <span className="motion-scan absolute inset-x-0 h-0.5 bg-primary-200 opacity-0" />
        </div>
      </div>
      <ul className="flex flex-col gap-2">
        {gateChecks.map((check, index) => (
          <li
            key={check}
            className="flex items-center gap-2.5 text-text-primary"
          >
            <span
              style={order(4 + index * 4)}
              className="motion-pop flex size-5 items-center justify-center rounded-full bg-brand text-white"
            >
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            {check}
          </li>
        ))}
      </ul>
    </div>
  );
}

function QueuesIllustration() {
  return (
    <div className="flex flex-col gap-3">
      {[
        { name: "Green", color: "text-primary-500" },
        { name: "Black", color: "text-[#171717] dark:text-natural-600" },
      ].map(({ name, color }) => (
        <div
          key={name}
          className="flex items-center gap-4 overflow-hidden rounded-2xl bg-primary-50 px-4 py-3"
        >
          <span className="w-12 font-medium text-text-primary">{name}</span>
          <span className={cn("flex gap-2", color)}>
            {[0, 1, 2, 3, 4].map((index) => (
              <CarFront
                key={index}
                style={order(index)}
                className="motion-queue size-6"
              />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function WalletIllustration() {
  return (
    <div className="flex flex-col gap-3">
      {[
        { label: "Top-up", kind: "Money in", icon: ArrowDownLeft },
        { label: "Area entry fee", kind: "Money out", icon: ArrowUpRight },
      ].map(({ label, kind, icon: Icon }, index) => (
        <div
          key={label}
          style={order(index * 3)}
          className="motion-pop flex items-center gap-3 rounded-2xl bg-primary-50 px-4 py-3"
        >
          <Icon className="size-5 text-primary-500" />
          <span className="font-medium text-text-primary">{label}</span>
          <span className="ml-auto text-sm text-text-secondary">{kind}</span>
        </div>
      ))}
    </div>
  );
}

function TerminalIllustration() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {[
        {
          label: "On the way",
          icon: Navigation,
          tile: "border-dashed border-primary-200 text-primary-500",
        },
        {
          label: "Inside",
          icon: CarFront,
          tile: "border-brand bg-brand text-white",
        },
        {
          label: "Free space",
          icon: CircleParking,
          tile: "border-transparent bg-primary-50 text-primary-500",
        },
      ].map(({ label, icon: Icon, tile }, index) => (
        <div
          key={label}
          style={order(index * 3)}
          className={cn(
            "motion-pop flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 font-medium sm:flex-col sm:items-start sm:gap-5 sm:py-4",
            tile,
          )}
        >
          <Icon className="size-6" strokeWidth={1.75} />
          {label}
        </div>
      ))}
    </div>
  );
}

const manualTools = [
  {
    title: "Fix a misread plate",
    text: "If a camera reads a plate that matches no taxi, a person can correct it from the live requests screen.",
  },
  {
    title: "Call more taxis",
    text: "Start a dispatch by hand, choosing the terminal queue, companies, taxi types and how many are needed.",
  },
  {
    title: "Send one specific taxi",
    text: "Assign a chosen taxi to a terminal queue, or move it to a different one when plans change.",
  },
  {
    title: "See who changed what",
    text: "Turning a user, company, wallet or taxi on or off is kept in a history with the person and the reason.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-primary-50 px-3 py-20 sm:px-5 lg:py-28 dark:bg-natural-50"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="max-w-2xl px-2 text-3xl font-bold tracking-tight text-balance text-text-primary sm:px-3 sm:text-5xl">
            The whole taxi line on one screen
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12">
          <Feature
            className="lg:col-span-7"
            title="Gates that know every taxi"
            text="Cameras read number plates at area and terminal gates, so a cleared taxi drives in and the visit is recorded."
          >
            <GateIllustration />
          </Feature>
          <Feature
            className="lg:col-span-5"
            delay={120}
            title="Two queues, one fair order"
            text="Green and black taxis line up in the order they join. A driver who turns down an offer can be moved back."
          >
            <QueuesIllustration />
          </Feature>
          <Feature
            className="lg:col-span-5"
            title="Wallets with a full record"
            text="Companies and drivers have their own wallets. Each payment shows the balance before and after."
          >
            <WalletIllustration />
          </Feature>
          <Feature
            className="lg:col-span-7"
            delay={120}
            title="Terminals, live"
            text="See which taxis are inside each terminal queue, which are on the way and where there is room."
          >
            <TerminalIllustration />
          </Feature>
        </div>

        <Reveal className="mt-16 grid gap-10 px-2 sm:px-3 lg:mt-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-balance text-text-primary sm:text-3xl">
              People can always step in
            </h3>
            <p className="mt-3 max-w-md leading-relaxed text-text-secondary">
              Airports don&apos;t run to plan every day. The operations team can
              take over any step by hand.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {manualTools.map(({ title, text }) => (
              <div key={title} className="border-t border-primary-100 pt-4">
                <dt className="font-semibold text-text-primary">{title}</dt>
                <dd className="mt-1.5 leading-relaxed text-text-secondary">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
