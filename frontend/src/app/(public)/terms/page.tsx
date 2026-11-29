import type { Metadata } from "next";
import LegalPageLayout from "@/components/marketing/LegalPageLayout";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "The rules for using anonimi: accounts, acceptable use, moderation, encryption limits and liability.",
  path: "/terms",
});

const UPDATED = "November 29, 2026";

const sections = [
  {
    id: "acceptance-of-terms",
    number: "01",
    title: "Agreement",
    body: (
      <p>
        By using anonimi you agree to these Terms and to our <a href="/privacy">Privacy Policy</a>. If you don&apos;t
        agree, please don&apos;t use the service.
      </p>
    ),
  },
  {
    id: "eligibility",
    number: "02",
    title: "Who Can Use anonimi",
    body: (
      <p>
        You must be at least 13, or the minimum age required where you live, and able to agree to these Terms. If you
        use anonimi for an organization, you confirm you are allowed to accept these Terms for it.
      </p>
    ),
  },
  {
    id: "description-of-service",
    number: "03",
    title: "The Service",
    body: (
      <p>
        anonimi is a free, real-time messaging service with private and group conversations, contacts, temporary
        sessions, Stealth messages and safety tools. We may add, change or remove features, and we may limit or stop
        the service at any time.
      </p>
    ),
  },
  {
    id: "accounts-and-security",
    number: "04",
    title: "Your Account",
    body: (
      <p>
        Keep your password and devices secure; you are responsible for activity on your account. Give accurate sign-up
        details and keep your email up to date so you can recover access. Your AID is permanent; your username can be
        changed.
      </p>
    ),
  },
  {
    id: "temporary-accounts",
    number: "05",
    title: "Temporary Sessions",
    body: (
      <p>
        A temporary session lasts up to 24 hours and doesn&apos;t need an email or password. Temporary sessions have
        some limits, such as uploading only one media file. To keep the account and its conversations, claim it by
        adding an email and password and verifying them before it expires. Unclaimed sessions are deleted.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    number: "06",
    title: "Acceptable Use",
    body: (
      <>
        <p>Don&apos;t use anonimi to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Share illegal content, including any content that sexually exploits children</li>
          <li>Harass, threaten, dox or impersonate anyone</li>
          <li>Send spam, scams, or automated bulk messages</li>
          <li>Break into accounts, probe or overload our systems, or get around blocks and bans</li>
          <li>Break any law that applies to you</li>
        </ul>
      </>
    ),
  },
  {
    id: "content-and-license",
    number: "07",
    title: "Your Content",
    body: (
      <p>
        You own what you send. You give anonimi a limited, worldwide, royalty-free permission to store, transmit and
        display your content only as needed to run the service for you and the people you message. You are
        responsible for having the right to share what you send.
      </p>
    ),
  },
  {
    id: "encryption",
    number: "08",
    title: "Encryption and Its Limits",
    body: (
      <>
        <p>
          The text of end-to-end encrypted messages can only be read on the devices of the people in the conversation;
          we can&apos;t read it. Photos, videos and files you send are not end-to-end encrypted and are stored by our
          media provider.
        </p>
        <p>
          Encryption doesn&apos;t stop the people you talk to from saving, forwarding or screenshotting messages. If you
          lose access to your devices and your recovery details, we may not be able to restore your encrypted
          messages.
        </p>
      </>
    ),
  },
  {
    id: "stealth-mode",
    number: "09",
    title: "Stealth Messages",
    body: (
      <p>
        Stealth messages delete themselves when their timer runs out. Until then they can be seen, and captured, by
        anyone in the conversation, so don&apos;t rely on Stealth to keep something from the person you send it to.
      </p>
    ),
  },
  {
    id: "moderation-and-enforcement",
    number: "10",
    title: "Reports and Moderation",
    body: (
      <>
        <p>
          You can report users, groups and messages. Moderators review reports using account information, report
          details, message metadata and any media attached to a reported message. They cannot read encrypted message
          text.
        </p>
        <p>
          To enforce these Terms we may remove content, issue warnings, limit features, or suspend or ban accounts.
          Moderation actions are recorded in an audit log.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    number: "11",
    title: "Third-Party Services",
    body: (
      <p>
        anonimi relies on outside providers for hosting, media storage, email and push notifications, as listed in our
        Privacy Policy. Links to other websites are not under our control, and we aren&apos;t responsible for them.
      </p>
    ),
  },
  {
    id: "termination",
    number: "12",
    title: "Ending Your Use",
    body: (
      <p>
        You can stop using anonimi and ask us to delete your account at any time. We may suspend or end your access if
        you break these Terms, put others at risk, or harm the service.
      </p>
    ),
  },
  {
    id: "disclaimers",
    number: "13",
    title: "Disclaimers",
    body: (
      <p>
        anonimi is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We work to keep it secure and
        reliable, but we don&apos;t promise it will always be available, error-free, or that messages will never be
        lost.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    number: "14",
    title: "Limitation of Liability",
    body: (
      <p>
        To the extent the law allows, anonimi is not liable for indirect, incidental, special, consequential or punitive
        damages, or for lost data or profits, arising from your use of the service. Nothing in these Terms limits
        liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "indemnification",
    number: "15",
    title: "Indemnity",
    body: (
      <p>
        If someone brings a claim against anonimi because of content you sent or because you broke these Terms, you
        agree to cover the resulting costs, to the extent the law allows.
      </p>
    ),
  },
  {
    id: "governing-law",
    number: "16",
    title: "Governing Law",
    body: (
      <p>
        These Terms are governed by the laws of the place where anonimi is operated, without regard to conflict-of-law
        rules, unless the law where you live gives you the right to rely on its own rules.
      </p>
    ),
  },
  {
    id: "changes-to-these-terms",
    number: "17",
    title: "Changes to These Terms",
    body: (
      <p>
        If we change these Terms we will update the date at the top of this page, and tell you in the app or by email
        about significant changes before they take effect. Continuing to use anonimi after that means you accept the
        new Terms.
      </p>
    ),
  },
  {
    id: "contact-information",
    number: "18",
    title: "Contact",
    body: (
      <p>
        Questions about these Terms: <a href="mailto:anonimi.main@gmail.com">anonimi.main@gmail.com</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      badge="Terms of Service"
      title="The rules for using anonimi."
      description="Plain-language terms: what you can expect from us, what we expect from you, and where encryption's limits are."
      updatedAt={UPDATED}
      highlight={{
        eyebrow: "The short version",
        title: "Be decent, keep your account safe, and know what encryption does and doesn't cover.",
        description:
          "We can moderate reports and enforce these rules without reading your encrypted messages. The full terms below explain the details.",
      }}
      quickFacts={[
        "You own what you send.",
        "Message text is end-to-end encrypted. Media files are not.",
        "Moderators act on reports and metadata, never on encrypted text.",
      ]}
      relatedLink={{ href: "/privacy", label: "Read the Privacy Policy" }}
      sections={sections}
    />
  );
}
