import { Building2, CarFront, RadioTower } from "lucide-react";

import { Reveal } from "@/components/site/reveal";

const audiences = [
  {
    icon: RadioTower,
    title: "Airport operations",
    text: "Set up terminals, queues, cameras and barriers, then watch the live board and act when a terminal needs taxis.",
  },
  {
    icon: Building2,
    title: "Taxi companies",
    text: "Keep your taxis and drivers up to date, choose who drives which taxi and follow your company wallet.",
  },
  {
    icon: CarFront,
    title: "Drivers",
    text: "Join the queue by driving in. Get offers on your phone, and know which terminal to go to and when to be there.",
  },
];

export function Audiences() {
  return (
    <section
      id="who-its-for"
      className="mx-auto max-w-330 scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28"
    >
      <Reveal>
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance text-text-primary sm:text-5xl">
          Made for everyone in the line
        </h2>
      </Reveal>
      <ul className="mt-10 lg:mt-14">
        {audiences.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Reveal className="grid gap-3 border-t border-border-subtle py-7 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-10 lg:py-9">
              <h3 className="flex items-center gap-4 text-2xl font-semibold tracking-tight text-text-primary">
                <Icon
                  aria-hidden
                  className="size-7 text-primary-500"
                  strokeWidth={1.75}
                />
                {title}
              </h3>
              <p className="max-w-xl text-lg leading-relaxed text-text-secondary">
                {text}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
