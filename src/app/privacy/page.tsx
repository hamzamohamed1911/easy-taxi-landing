import type { Metadata } from "next";

import { Fact } from "@/components/site/fact";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { Placeholder } from "@/components/site/placeholder";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What Easy Taxi collects about drivers, companies, staff and vehicles, including plates, gate cameras, location and wallets.",
  alternates: canonical("/privacy"),
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Easy Taxi is operated by <Fact name="legalName" />, at{" "}
          <Fact name="address" />. We are responsible for the personal data
          described here. For privacy questions, write to{" "}
          <Fact name="privacyEmail" />.
        </p>
        <p>
          <Placeholder>
            Confirm the roles of the airport and the taxi companies: which of
            them also decide how this data is used
          </Placeholder>
        </p>
      </>
    ),
  },
  {
    id: "who-it-covers",
    title: "Who this covers",
    body: (
      <p>
        This policy covers drivers, taxi company staff, airport and operations
        staff, visitors to this website, and anyone whose vehicle passes one of
        our gate cameras. Easy Taxi does not take bookings from passengers and
        does not ask passengers for personal data.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <ul>
        <li>
          <strong>Account details.</strong> Full name, username, phone number,
          email address if given, role, company and password. Passwords are
          stored in protected form.
        </li>
        <li>
          <strong>Driver details.</strong> Iqama (residence permit) number, the
          taxi assigned to you and your account status.
        </li>
        <li>
          <strong>Vehicle details.</strong> Plate number, category, type,
          manufacturer, model and colour.
        </li>
        <li>
          <strong>Work records.</strong> Entries and exits, queue positions,
          offers and your answers to them, assignments and arrival times.
        </li>
        <li>
          <strong>Wallet records.</strong> Balances, top-ups, fees, dates and
          who recorded them.
        </li>
        <li>
          <strong>Phone notification token.</strong> A code that lets us send
          alerts to the driver app on your phone.
        </li>
        <li>
          <strong>Activation records.</strong> When an account, company, wallet
          or taxi was turned on or off, by whom and why.
        </li>
      </ul>
    ),
  },
  {
    id: "cameras",
    title: "Number plates and gate cameras",
    body: (
      <>
        <p>
          Cameras at area and terminal gates read the number plate of each
          vehicle that approaches. We record the plate, the camera, the time
          and whether the vehicle was entering or leaving. We use this to
          identify registered taxis, open barriers, record fees and keep queues
          correct.
        </p>
        <p>
          A camera may also read a plate that is not registered with us. That
          reading is shown to staff so they can check for a mistake. If staff
          correct a plate, we keep both the original and the corrected reading.
        </p>
        <p>
          <Placeholder>
            Confirm whether the cameras store photos or video, who can see them
            and how long they are kept
          </Placeholder>
        </p>
      </>
    ),
  },
  {
    id: "location",
    title: "Location data",
    body: (
      <>
        <p>
          We know where a taxi is from the gates it passes: which area or
          terminal queue it entered, when, and when it left. This tells the
          operations team which taxis are waiting, on the way or inside a
          terminal.
        </p>
        <p>
          We do not use this to follow a taxi between gates.{" "}
          <Placeholder>
            Confirm whether the driver app collects phone (GPS) location. If it
            does, say when, why and how to turn it off
          </Placeholder>
        </p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Wallets and payments",
    body: (
      <p>
        We keep a record of each wallet payment so that companies and drivers
        can check it and we can meet accounting duties.{" "}
        <Placeholder>
          If online top-ups are offered, name the payment provider and state
          that card details go to it and not to Easy Taxi
        </Placeholder>
      </p>
    ),
  },
  {
    id: "why",
    title: "Why we use personal data",
    body: (
      <>
        <ul>
          <li>To create accounts and check who is signing in.</li>
          <li>To control gates and keep taxi queues in order.</li>
          <li>To send offers, assignments and alerts to drivers.</li>
          <li>To take fees, record top-ups and answer payment questions.</li>
          <li>To keep people and sites safe, and look into misuse.</li>
          <li>To meet legal duties and answer lawful requests.</li>
        </ul>
        <p>
          <Placeholder>
            State the legal basis for each use under the governing data
            protection law
          </Placeholder>
        </p>
      </>
    ),
  },
  {
    id: "automated",
    title: "Automatic decisions",
    body: (
      <p>
        Some steps happen automatically. The system can refuse entry when a
        taxi, driver or wallet does not meet the entry rules, choose which
        taxis receive an offer based on queue order, and move a taxi back after
        an offer is declined or runs out. You can ask the operations team to
        review a result you think is wrong.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <ul>
          <li>
            <strong>Your taxi company,</strong> which can see its own drivers,
            taxis and wallet records.
          </li>
          <li>
            <strong>Airport and operations staff,</strong> according to their
            role.
          </li>
          <li>
            <strong>Service providers</strong> that run parts of the system for
            us, including Google Firebase, which delivers phone notifications,
            and our hosting provider, <Fact name="hosting" />.
          </li>
          <li>
            <strong>Authorities,</strong> when the law requires it.
          </li>
        </ul>
        <p>We do not sell personal data.</p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Data sent to other countries",
    body: (
      <p>
        Some providers may handle data outside your country. When that happens,
        we use the protections the law requires.{" "}
        <Placeholder>
          List the countries involved and the transfer safeguards
        </Placeholder>
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <ul>
          <li>
            Account and vehicle details: <Fact name="retentionAccounts" />
          </li>
          <li>
            Gate, queue and assignment records: <Fact name="retentionGate" />
          </li>
          <li>
            Wallet and payment records: <Fact name="retentionPayments" />
          </li>
        </ul>
        <p>
          We may keep data for longer when the law requires it or while a
          dispute is open.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        Access depends on each person’s role, and accounts need a password.
        Important changes, such as turning an account off, are recorded with
        the person who made them. No system is completely secure. If a breach
        puts you at risk, we will tell you and the authorities as the law
        requires.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your choices and rights",
    body: (
      <>
        <p>
          Depending on the law that applies to you, you can ask us to show you
          your data, correct it, delete it, limit how we use it, or give you a
          copy. Write to <Fact name="privacyEmail" />. We may need to check who
          you are first. Some records, such as payments, may have to be kept.
        </p>
        <p>
          You can turn off notifications in your phone settings, but you may
          then miss offers. If you are not happy with our answer, you can
          complain to <Fact name="regulator" />.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "This website",
    body: (
      <p>
        This website has no contact forms, advertising or visitor tracking. If
        you choose a light or dark theme, your browser remembers the choice on
        your own device. Our hosting provider may keep standard server logs,
        such as IP addresses, for security.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Easy Taxi is a work tool for adults. We do not knowingly create
        accounts for anyone under 18.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We will post any new version here with a new effective date, and give
        notice of important changes <Fact name="noticePeriod" /> before they
        apply.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Privacy questions and requests: <Fact name="privacyEmail" />,{" "}
        <Fact name="address" />.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="What we collect about drivers, taxi companies, staff and vehicles, why we need it, and the choices you have."
      effectiveDate="privacyEffectiveDate"
      sections={sections}
    />
  );
}
