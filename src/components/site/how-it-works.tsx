import { CarFront } from "lucide-react";

import { Reveal } from "@/components/site/reveal";

const stops = [
  {
    place: "Gate",
    title: "The camera reads the plate",
    text: "Easy Taxi checks the taxi, its driver and the wallet, records the entry fee and opens the barrier.",
  },
  {
    place: "Queue",
    title: "The taxi takes its place",
    text: "Green and black taxis wait in separate queues, in order, with every position visible to the operations team.",
  },
  {
    place: "Dispatch",
    title: "The next drivers get an offer",
    text: "When a terminal runs short, taxis at the front of the queue are asked first. Drivers accept on their phone.",
  },
  {
    place: "Terminal",
    title: "The taxi heads to its terminal",
    text: "The driver sees where to go and when to be there. When a taxi leaves with passengers, its space can be filled again.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-330 scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28"
    >
      <Reveal>
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance text-text-primary sm:text-5xl">
          One road from the gate to the terminal
        </h2>
      </Reveal>
      <Reveal className="relative mt-12 lg:mt-16">
        <div
          aria-hidden
          className="road-y motion-road-y absolute top-3 bottom-24 left-2.75 w-0.5 lg:hidden"
        />
        <div
          aria-hidden
          className="road-x motion-road-x absolute inset-x-0 top-2.75 hidden h-0.5 lg:block"
        />
        <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
          {stops.map(({ place, title, text }) => (
            <li key={place} className="relative pl-12 lg:pl-0">
              <span
                aria-hidden
                className="absolute top-0 left-0 size-6 rounded-full border-[6px] border-brand bg-background ring-6 ring-background lg:static lg:block"
              />
              <p className="font-semibold text-primary-500 lg:mt-6">{place}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-text-primary">
                {title}
              </h3>
              <p className="mt-2 max-w-md leading-relaxed text-text-secondary">
                {text}
              </p>
            </li>
          ))}
        </ol>
        {/* Drives along the road and stops at the fourth column, the terminal. */}
        <span
          aria-hidden
          className="motion-drive absolute -top-2 left-[calc(75%+1rem)] hidden size-10 items-center justify-center rounded-full bg-brand text-white ring-6 ring-background lg:flex"
        >
          <CarFront className="size-5" />
        </span>
      </Reveal>
    </section>
  );
}
