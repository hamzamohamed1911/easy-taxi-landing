import { FileWarning } from "lucide-react";
import type { ReactNode } from "react";

import { Fact } from "@/components/site/fact";
import type { SiteFactKey } from "@/lib/site";

export type LegalSection = { id: string; title: string; body: ReactNode };

type LegalPageProps = {
  title: string;
  intro: string;
  effectiveDate: SiteFactKey;
  sections: LegalSection[];
};

function Contents({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="flex flex-col text-sm">
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="block rounded-lg px-3 py-1.5 text-text-secondary outline-none hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function LegalPage({
  title,
  intro,
  effectiveDate,
  sections,
}: LegalPageProps) {
  return (
    <div className="mx-auto max-w-330 px-5 pt-14 pb-20 sm:px-8 lg:pt-20 lg:pb-28">
      <header className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-balance text-text-primary sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-text-secondary">
          {intro}
        </p>
        <p className="mt-4 text-text-secondary">
          Effective date: <Fact name={effectiveDate} />
        </p>
      </header>

      {/* Remove this notice once a lawyer has approved the text. */}
      <aside
        aria-label="Draft notice"
        className="mt-8 flex max-w-3xl gap-3 rounded-2xl bg-warning-50 p-4 text-warning-800"
      >
        <FileWarning aria-hidden className="mt-0.5 size-5 shrink-0" />
        <p>
          <strong className="font-semibold">Draft for legal review.</strong>{" "}
          This text is not in force yet. Highlighted items in brackets still
          need to be filled in or confirmed.
        </p>
      </aside>

      <div className="mt-12 grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
        <details className="rounded-2xl border border-border-subtle p-2 lg:hidden">
          <summary className="cursor-pointer rounded-lg px-3 py-2 font-semibold text-text-primary">
            On this page
          </summary>
          <nav aria-label="On this page">
            <Contents sections={sections} />
          </nav>
        </details>
        <nav
          aria-label="On this page"
          className="scrollbar-on-hover sticky top-28 -ml-3 hidden max-h-[calc(100svh-8rem)] self-start overflow-y-auto lg:block"
        >
          <p className="mb-2 px-3 font-semibold text-text-primary">
            On this page
          </p>
          <Contents sections={sections} />
        </nav>

        <div className="flex max-w-[68ch] min-w-0 flex-col gap-12">
          {sections.map(({ id, title: heading, body }) => (
            <section key={id} id={id} className="scroll-mt-28">
              <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
                {heading}
              </h2>
              <div className="mt-3 flex flex-col gap-4 leading-7 text-text-secondary [&_a]:text-primary-500 [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-text-primary [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_ul]:marker:text-primary-200">
                {body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
