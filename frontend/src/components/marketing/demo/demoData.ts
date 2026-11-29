/* Demo data for the interactive app preview on the landing page. Nothing here touches the backend. */

export type NavView = "chats" | "contacts" | "archive" | "profile" | "settings";
export type Status = "online" | "away" | "dnd" | "invisible";

export interface DemoMessage {
  id: number;
  /** "me" or the sender's username. */
  from: string;
  text: string;
  /** Epoch ms when a stealth message expires. */
  expiresAt?: number;
  /** For seeded messages that should already read as expired. */
  expired?: boolean;
}

export interface DemoConversation {
  id: string;
  name: string;
  initials: string;
  aid: string;
  kind: "dm" | "group";
  members?: string[];
  online?: boolean;
  archived?: boolean;
  unread: number;
  /** Ordering key: higher = more recent. */
  activity: number;
  lastTime: string;
  messages: DemoMessage[];
  replies: string[];
}

export interface DemoContact {
  username: string;
  initials: string;
  aid: string;
  online?: boolean;
}

let seq = 100;
export const nextId = () => ++seq;

export const contacts: DemoContact[] = [
  { username: "maya", initials: "MK", aid: "aid_M4yaR7q1", online: true },
  { username: "leo", initials: "LB", aid: "aid_Le0b8Wz2" },
  { username: "samwilson", initials: "SW", aid: "aid_S4mW1ls0", online: true },
  { username: "jamiechen", initials: "JC", aid: "aid_J4m13Chn" },
  { username: "noor.k", initials: "NK", aid: "aid_Q7m2Lx0b" },
  { username: "priya", initials: "PR", aid: "aid_Pr1y4Xk9", online: true },
];

export const initialConversations: DemoConversation[] = [
  {
    id: "design-crit",
    name: "Design crit",
    initials: "DC",
    aid: "grp_D3s1gnCr",
    kind: "group",
    members: ["maya", "leo"],
    online: true,
    unread: 0,
    activity: 6,
    lastTime: "now",
    messages: [
      { id: 1, from: "maya", text: "Final pass on the onboarding flow is up." },
      { id: 2, from: "leo", text: "The AID step is so much cleaner now" },
      { id: 3, from: "me", text: "Agreed. Nobody asks for a phone number anymore." },
      { id: 4, from: "maya", text: "Ship it Friday?" },
    ],
    replies: ["Friday works 🙌", "I'll write the release notes", "Let's do it"],
  },
  {
    id: "samwilson",
    name: "samwilson",
    initials: "SW",
    aid: "aid_S4mW1ls0",
    kind: "dm",
    online: true,
    unread: 2,
    activity: 5,
    lastTime: "12m",
    messages: [
      { id: 5, from: "me", text: "Tickets are booked for Saturday" },
      { id: 6, from: "samwilson", text: "No way" },
      { id: 7, from: "samwilson", text: "Can't wait!" },
    ],
    replies: ["See you there!", "I'll bring snacks", "haha yes"],
  },
  {
    id: "jamiechen",
    name: "jamiechen",
    initials: "JC",
    aid: "aid_J4m13Chn",
    kind: "dm",
    unread: 0,
    activity: 4,
    lastTime: "1h",
    messages: [
      { id: 8, from: "jamiechen", text: "Lunch this week?" },
      { id: 9, from: "me", text: "Same place at 12:30?" },
    ],
    replies: ["Perfect, see you", "12:30 it is", "👍"],
  },
  {
    id: "noor",
    name: "noor.k",
    initials: "NK",
    aid: "aid_Q7m2Lx0b",
    kind: "dm",
    unread: 0,
    activity: 3,
    lastTime: "Mon",
    messages: [
      { id: 10, from: "noor.k", text: "what's the door code again?" },
      { id: 11, from: "me", text: "", expired: true },
      { id: 12, from: "noor.k", text: "got it, thanks" },
    ],
    replies: ["noted 👀", "deleting my copy too", "ok that's actually cool"],
  },
  {
    id: "climbing",
    name: "Climbing crew",
    initials: "CC",
    aid: "grp_Cl1mbCrw",
    kind: "group",
    members: ["leo", "priya"],
    unread: 0,
    activity: 2,
    lastTime: "Sun",
    messages: [
      { id: 13, from: "priya", text: "Gym on Thursday?" },
      { id: 14, from: "leo", text: "rope's in my car" },
    ],
    replies: ["I'm in", "Thursday 7pm?", "bringing chalk"],
  },
  {
    id: "landlord",
    name: "old landlord",
    initials: "OL",
    aid: "aid_L4ndL0rd",
    kind: "dm",
    archived: true,
    unread: 0,
    activity: 1,
    lastTime: "Mar",
    messages: [
      { id: 15, from: "old landlord", text: "Deposit has been returned." },
      { id: 16, from: "me", text: "Received, thank you!" },
    ],
    replies: ["You're welcome", "All the best"],
  },
];

export const STEALTH_SECONDS = 15;
