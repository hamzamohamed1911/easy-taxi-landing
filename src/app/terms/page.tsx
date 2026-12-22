import type { Metadata } from "next";
import Link from "next/link";

import { Fact } from "@/components/site/fact";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { Placeholder } from "@/components/site/placeholder";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description:
    "The rules for using Easy Taxi: accounts, taxis and drivers, queues, dispatch, wallets and payments.",
  alternates: canonical("/terms"),
};

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          Easy Taxi is operated by <Fact name="legalName" />, registered under
          number <Fact name="registration" />, at <Fact name="address" />. In
          these terms, “we” and “us” mean that company.
        </p>
        <p>
          These terms apply to the Easy Taxi website, the operations dashboard,
          the driver app and the gate and queue systems connected to them. By
          using any of them, you agree to these terms. If you use Easy Taxi for
          a company, you confirm that you may accept these terms for it.
        </p>
      </>
    ),
  },
  {
    id: "service",
    title: "What Easy Taxi does",
    body: (
      <>
        <p>
          Easy Taxi manages taxis serving airport terminals. It records taxis
          entering and leaving controlled areas, keeps waiting queues, sends
          dispatch offers and assignments to drivers, and keeps wallets for
          taxi companies and drivers.
        </p>
        <p>
          Easy Taxi is not a passenger booking service. The ride itself is
          provided by the driver and the taxi company, who are responsible for
          it.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Accounts",
    body: (
      <ul>
        <li>
          Accounts are created for staff, taxi companies and drivers by an
          authorised user. There is no open sign-up.
        </li>
        <li>
          Your account details must be correct. Tell your company or us when
          they change.
        </li>
        <li>
          Keep your password private and do not share your account. Tell us at
          once if you think someone else has used it.
        </li>
        <li>
          Your role decides what you can see and do. Do not try to go beyond
          it.
        </li>
        <li>
          Driver accounts must be activated by the operations team before they
          can be used.
        </li>
      </ul>
    ),
  },
  {
    id: "companies",
    title: "Taxi companies",
    body: (
      <>
        <p>If you run a taxi company on Easy Taxi, you agree to:</p>
        <ul>
          <li>
            register only taxis and drivers you are allowed to operate, with
            the licences, permits and insurance the law requires;
          </li>
          <li>
            keep each taxi’s plate number, category, type, model and colour up
            to date;
          </li>
          <li>make sure the right driver is assigned to each taxi;</li>
          <li>
            tell your drivers about these terms and the{" "}
            <Link href="/privacy">privacy policy</Link>.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "drivers",
    title: "Drivers",
    body: (
      <>
        <p>If you drive a taxi on Easy Taxi, you agree to:</p>
        <ul>
          <li>hold a valid driving licence and any permit your work needs;</li>
          <li>drive only the taxi assigned to you;</li>
          <li>
            follow traffic law, airport rules and the directions of gate and
            terminal staff;
          </li>
          <li>
            use your phone safely. Do not answer an offer in a way that
            distracts you from driving.
          </li>
        </ul>
        <p>
          Using Easy Taxi does not make you our employee or agent. Your working
          relationship is with your taxi company.
        </p>
      </>
    ),
  },
  {
    id: "gates",
    title: "Plates, cameras and gates",
    body: (
      <>
        <p>
          Cameras at area and terminal gates read number plates to identify
          taxis and control barriers. Plates must be real, clean, readable and
          match the registered taxi. Do not cover, change or swap a plate, or
          follow another vehicle through a barrier.
        </p>
        <p>
          Cameras can misread a plate. When that happens, staff may check and
          correct the reading before the taxi goes through. Follow their
          directions and tell them if a record about your taxi is wrong.
        </p>
      </>
    ),
  },
  {
    id: "queues",
    title: "Queues, offers and assignments",
    body: (
      <ul>
        <li>
          Taxis wait in the queue for their category, green or black. A place
          in a queue does not guarantee a trip, a terminal or any income.
        </li>
        <li>
          Dispatch offers are open for a short time. Declining an offer, or
          letting it run out, can move the taxi back in the queue.
        </li>
        <li>
          After accepting an offer or receiving an assignment, the driver must
          go to the given terminal queue within the arrival time shown.
        </li>
        <li>
          The operations team can assign a taxi directly, move it to another
          terminal queue, or remove it for safety or operational reasons.
        </li>
        <li>Do not enter a terminal queue without an assignment to it.</li>
      </ul>
    ),
  },
  {
    id: "wallets",
    title: "Wallets, fees and payments",
    body: (
      <>
        <p>
          Companies and drivers each have a wallet. Wallet balances are used
          only to pay Easy Taxi charges. A wallet is not a bank account and
          earns no interest.
        </p>
        <ul>
          <li>
            <strong>Entry fees.</strong> Entering a controlled area can carry a
            fee, set for each area. It is taken from the company wallet first.
            If that wallet cannot pay, it is taken from the driver’s wallet.
          </li>
          <li>
            <strong>Assignments.</strong> Some assignments made by the
            operations team also carry a charge, which appears in the payment
            record.
          </li>
          <li>
            <strong>Top-ups.</strong> The operations team records top-ups to a
            wallet.{" "}
            <Placeholder>
              Confirm whether online top-ups are offered, and through which
              payment provider
            </Placeholder>
          </li>
          <li>
            <strong>Low balance.</strong> A taxi may be refused entry when
            neither wallet can pay. Some wallets are allowed to go below zero,
            and any amount owed must be paid.
          </li>
          <li>
            <strong>Refunds.</strong> <Fact name="refundPolicy" />
          </li>
        </ul>
        <p>
          Every payment shows the balance before and after. If one looks wrong,
          tell us as soon as you can using the contact details below.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Things you must not do",
    body: (
      <ul>
        <li>Give false information about a person, company or taxi.</li>
        <li>Interfere with cameras, barriers or other gate equipment.</li>
        <li>
          Try to gain a place in a queue unfairly, or pay someone to get one.
        </li>
        <li>
          Get around security, collect data in bulk, or copy or resell the
          service.
        </li>
        <li>Use Easy Taxi for anything unlawful.</li>
      </ul>
    ),
  },
  {
    id: "suspension",
    title: "Suspending and closing accounts",
    body: (
      <>
        <p>
          We may deactivate a user, company, wallet or taxi if these terms are
          broken, if documents are missing or out of date, or when needed for
          safety, security or the law. We record the reason. Where we can, we
          will tell you why and how to ask for a review.
        </p>
        <p>
          You can ask us to close your account at any time. Amounts owed stay
          payable, and any remaining balance is handled under the refund rules
          above.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    title: "Service availability",
    body: (
      <p>
        We work to keep Easy Taxi running, but cameras, networks, phones and
        notifications can fail, and we sometimes need to do maintenance. Gate
        and terminal staff may use manual steps while a part of the system is
        down. Follow their directions.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Our responsibility",
    body: (
      <>
        <p>
          Nothing in these terms limits responsibility that the law does not
          allow us to limit.
        </p>
        <p>
          Beyond that, we are not responsible for the conduct of drivers,
          companies or passengers, for lost trips or income, or for delays
          caused by events outside our control. Our total responsibility is
          limited to <Fact name="liabilityCap" />.
        </p>
      </>
    ),
  },
  {
    id: "ownership",
    title: "Ownership",
    body: (
      <p>
        The Easy Taxi name, logo, software and content belong to us or our
        licensors. You may use them only as needed to use the service.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms. We will post the new version here with a new
        effective date, and give notice of important changes{" "}
        <Fact name="noticePeriod" /> before they apply.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by <Fact name="governingLaw" />. Disputes that
        cannot be settled by talking to us first go to{" "}
        <Fact name="courts" />.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms: <Fact name="email" />,{" "}
        <Fact name="phone" />, <Fact name="address" />.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      intro="The rules for taxi companies, drivers and staff who use Easy Taxi, and for visitors to this website."
      effectiveDate="termsEffectiveDate"
      sections={sections}
    />
  );
}
