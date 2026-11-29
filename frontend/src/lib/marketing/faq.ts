export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const faqCategories: FaqCategory[] = [
  {
    id: "getting-started",
    title: "Getting started",
    items: [
      {
        question: "What is anonimi?",
        answer:
          "A private messenger that identifies you by an AID instead of a phone number. You sign up with an email that nobody else sees, and share your AID with the people you want to talk to.",
      },
      {
        question: "How do I get started?",
        answer:
          "Create a free account with an email address and you get your AID straight away. Share it with people you trust, or wait for message requests and accept the ones you want.",
      },
      {
        question: "Is anonimi free?",
        answer:
          "Yes. Messaging, groups, media and every privacy feature are free, with no limits on messages.",
      },
    ],
  },
  {
    id: "identity",
    title: "Identity & privacy",
    items: [
      {
        question: "What is an AID?",
        answer:
          "Your anonimi ID: a random string like aid_a8F3kP29 that people use to find and message you. It isn't tied to your phone number, email or real name.",
      },
      {
        question: "Can I change my AID?",
        answer:
          "No. Your AID stays the same so people can always reach you. You can change your username and profile details in settings whenever you like.",
      },
      {
        question: "Can anonimi read my messages?",
        answer:
          "No. Message text is end-to-end encrypted with a key per conversation. Our servers deliver the encrypted message but can't open it, and neither can moderators or admins. Photos and files you send are not end-to-end encrypted.",
      },
      {
        question: "Do you sell my data?",
        answer:
          "No. We never sell data to anyone, and we only keep what we need to run the service.",
      },
    ],
  },
  {
    id: "features",
    title: "Features",
    items: [
      {
        question: "What is a temporary account?",
        answer:
          "A 24-hour session that needs no email or password. If you want to keep your conversations, add an email and password before the time runs out to claim the account.",
      },
      {
        question: "How does Stealth Mode work?",
        answer:
          "You set a timer on a message. When the timer runs out, the message is deleted and the conversation shows an expired placeholder instead.",
      },
      {
        question: "How do group chats work?",
        answer:
          "Groups have owners, admins and members. Admins can approve join requests, set nicknames, and control who can send messages or add people.",
      },
      {
        question: "Can I send images and files?",
        answer:
          "Yes. You can send images, video and documents, including JPG, PNG, GIF, MP4, PDF and ZIP files. Message text is end-to-end encrypted, but files are not: they're stored by our media provider, so don't send files that need end-to-end protection.",
      },
    ],
  },
  {
    id: "safety",
    title: "Safety & moderation",
    items: [
      {
        question: "How do I block or report someone?",
        answer:
          "Open their profile and choose Block or Report. A block stops them contacting you straight away. A report goes to the moderation team.",
      },
      {
        question: "What happens when I block someone?",
        answer:
          "They can't message you or see your online status, your existing conversation is hidden, and they aren't told that you blocked them.",
      },
      {
        question: "How long do reports take?",
        answer:
          "Moderators usually review reports within 24 to 48 hours, and urgent safety reports are looked at first.",
      },
    ],
  },
];
