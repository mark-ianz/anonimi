import type { Metadata } from "next";
import LegalPageLayout from "@/components/marketing/LegalPageLayout";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What anonimi collects, what stays end-to-end encrypted, which providers we use, and how to delete your data.",
  path: "/privacy",
});

const UPDATED = "November 29, 2026";

const sections = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    body: (
      <p>
        This policy explains what information anonimi collects when you use our website and messaging service, why we
        collect it, who we share it with, and the choices you have. We try to collect as little as possible: you can use
        anonimi with only an email address, and the text of your end-to-end encrypted messages is never readable by us.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    body: (
      <>
        <p>
          <strong>Account details.</strong> Your email address (required, never shown to other users), your username,
          your password (stored only as a salted hash), and the AID we generate for you. If you choose to add a phone
          number in your profile, we store it to let you sign in and verify it with a code. A phone number is never
          required and is never shown to other users.
        </p>
        <p>
          <strong>Profile and preferences.</strong> Your display name, avatar, online status, and app preferences such as
          font style and notification sounds.
        </p>
        <p>
          <strong>Messages.</strong> For end-to-end encrypted conversations we store only the encrypted message and the
          metadata needed to deliver it: sender, conversation, timestamps, message type, delivery and read state, and a
          stealth timer if you set one. We cannot read the text.
        </p>
        <p>
          <strong>Encryption keys.</strong> Public keys, and encrypted copies of conversation keys and of your private
          key so you can restore access on a new device. These copies are encrypted and are not usable by us to read
          your messages.
        </p>
        <p>
          <strong>Photos, videos and files.</strong> Media you send in chats, and avatars, are uploaded to our media
          storage provider. <strong>Media files are not end-to-end encrypted</strong>: they are stored by our provider
          and delivered by link. Don&apos;t send a file if you need it to have end-to-end protection.
        </p>
        <p>
          <strong>Social features.</strong> Your contacts and nicknames, blocks, message requests, groups, group roles,
          invite links and join requests.
        </p>
        <p>
          <strong>Reports, support and contact.</strong> When you report a user, group or message, we store the report
          and your note. For a reported message we keep its metadata and any attached media, but not encrypted message
          text. We also keep support tickets and anything you send through our contact form (name, email, subject and
          message).
        </p>
        <p>
          <strong>Temporary sessions.</strong> A temporary username and an expiry time.
        </p>
        <p>
          <strong>Push notifications.</strong> If you turn them on, the push subscription your browser gives us, so we
          can deliver notifications.
        </p>
        <p>
          <strong>Technical data.</strong> IP address, browser and device information, and timestamps in server logs,
          used to keep the service secure and working.
        </p>
        <p>
          <strong>Website analytics.</strong> Our website uses Vercel Web Analytics and Speed Insights to count page
          views and measure page performance. They do not use cookies.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    number: "03",
    title: "How We Use Information",
    body: (
      <>
        <p>We use information only to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Create and secure your account, and verify your email or phone number</li>
          <li>Deliver messages, media, notifications and group features</li>
          <li>Keep people safe: handle reports, blocks, warnings and bans</li>
          <li>Answer support requests and messages you send us</li>
          <li>Fix problems, prevent abuse, and understand how the website performs</li>
        </ul>
        <p>We do not sell your information, use it for advertising, or build advertising profiles.</p>
      </>
    ),
  },
  {
    id: "encrypted-messages",
    number: "04",
    title: "Who Can Read Your Messages",
    body: (
      <>
        <p>
          The text of end-to-end encrypted messages can be read only on the devices of the people in the conversation.
          Our staff, moderators and administrators have no tool to read it, and new members of a group can&apos;t read
          messages sent before they joined.
        </p>
        <p>
          Encryption protects messages in transit and on our servers. It can&apos;t stop someone you message from
          copying, forwarding or taking a screenshot of what you send.
        </p>
      </>
    ),
  },
  {
    id: "how-we-share-information",
    number: "05",
    title: "Service Providers and Sharing",
    body: (
      <>
        <p>We share information only with providers that help us run anonimi, and only what they need:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Website and application hosting</li>
          <li>Database hosting</li>
          <li>Cloudinary, for storing avatars and media</li>
          <li>An email delivery provider (such as Resend), for verification and account emails</li>
          <li>Your browser&apos;s push service (for example Google, Apple or Mozilla), if you enable notifications</li>
          <li>Vercel, for website analytics and performance measurement</li>
        </ul>
        <p>
          We may also disclose information if the law requires it, to protect someone&apos;s safety, or as part of a
          merger or transfer of the service. Even then, we cannot provide the text of end-to-end encrypted messages,
          because we don&apos;t have it.
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-storage",
    number: "06",
    title: "Cookies and Local Storage",
    body: (
      <p>
        We use your browser&apos;s storage to keep you signed in, remember your preferences, and keep your encryption
        keys on your device. We don&apos;t use advertising or cross-site tracking cookies.
      </p>
    ),
  },
  {
    id: "data-retention",
    number: "07",
    title: "How Long We Keep Data",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Account data is kept until you delete your account.</li>
        <li>Temporary accounts and their data are deleted 24 hours after they start, unless you claim the account.</li>
        <li>Stealth messages are deleted when their timer runs out, leaving an &ldquo;expired&rdquo; placeholder.</li>
        <li>Reports, moderation actions and audit logs are kept as long as needed to keep the service safe.</li>
        <li>Server logs are kept for a limited time for security and debugging.</li>
      </ul>
    ),
  },
  {
    id: "stealth-messages",
    number: "08",
    title: "Stealth Messages",
    body: (
      <p>
        Stealth messages delete themselves for everyone in the conversation when their timer runs out. Before that,
        anyone in the conversation can still see them, and could copy or screenshot them.
      </p>
    ),
  },
  {
    id: "data-security",
    number: "09",
    title: "Security",
    body: (
      <p>
        We use end-to-end encryption for message text, encrypted connections for everything else, hashed passwords,
        and access controls with audit logs for staff tools. No system is perfectly secure, so we can&apos;t guarantee
        absolute security, but we will tell affected users about a breach as the law requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    number: "10",
    title: "Your Choices and Rights",
    body: (
      <>
        <p>You can:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>See and edit your profile, username and phone number in settings</li>
          <li>Remove your phone number at any time</li>
          <li>Turn push notifications on or off</li>
          <li>Block people and control message requests</li>
          <li>Request deletion of your account and its data</li>
        </ul>
        <p>
          Depending on where you live, you may also have the right to access, correct, export or object to the use of
          your data. Contact us and we will respond within the time the law requires.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    number: "11",
    title: "International Transfers",
    body: (
      <p>
        We and our providers may process data in countries other than your own. When we do, we rely on the safeguards
        those providers offer for international transfers.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    number: "12",
    title: "Children",
    body: (
      <p>
        anonimi is not for children under 13, or under the minimum age to consent to data processing where they live.
        If you believe a child has given us personal information, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    number: "13",
    title: "Changes to This Policy",
    body: (
      <p>
        If we change this policy, we will update the date at the top of this page. For significant changes we will
        also let you know in the app or by email before they take effect.
      </p>
    ),
  },
  {
    id: "contact-us",
    number: "14",
    title: "Contact Us",
    body: (
      <p>
        Questions or requests about your privacy: <a href="mailto:anonimi.main@gmail.com">anonimi.main@gmail.com</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      badge="Privacy Policy"
      title="How anonimi handles your data."
      description="What we collect, what stays end-to-end encrypted, and the few things we can see. Written to be read, not skimmed past."
      updatedAt={UPDATED}
      highlight={{
        eyebrow: "Privacy at a glance",
        title: "We can't read your messages. Here's exactly what we can see.",
        description:
          "Message text is end-to-end encrypted. To run the service we still keep account details, delivery metadata and the media you send, and this page lists all of it.",
      }}
      quickFacts={[
        "Message text is end-to-end encrypted. Photos, videos and files are not.",
        "Only an email is required. A phone number is optional and never shown to others.",
        "No ads, no selling data, no tracking cookies.",
      ]}
      relatedLink={{ href: "/terms", label: "Read the Terms of Service" }}
      sections={sections}
    />
  );
}
