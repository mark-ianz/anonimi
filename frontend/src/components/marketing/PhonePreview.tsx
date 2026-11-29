import PhoneShell from "@/components/marketing/PhoneShell";
import {
  MockAppBar,
  MockChatHeader,
  MockComposer,
  MockMessage,
  MockReadReceipt,
  TypingIndicator,
} from "@/components/marketing/demo/RealUI";

/**
 * The hero phone: the real mobile chat screen (app bar + ChatView), built from the RealUI kit so it
 * matches the product exactly. Static: nothing here is interactive.
 */
export default function PhonePreview({ className }: { className?: string }) {
  return (
    <PhoneShell
      className={className}
      label="anonimi on a phone: a chat with noor.k, including a stealth message counting down before it deletes itself."
    >
      <MockAppBar />
      <MockChatHeader name="noor.k" status="Online" showBack />
      <div className="flex flex-1 flex-col justify-end overflow-hidden py-3">
        <MockMessage showAvatar>are you still coming tonight?</MockMessage>
        <MockMessage mine position="first">
          yes!
        </MockMessage>
        <MockMessage mine position="last">
          what&apos;s the address?
        </MockMessage>
        <MockMessage showAvatar stealth={{ remaining: "58:12" }}>
          18 Calle Real, 3F. door code 4471
        </MockMessage>
        <MockMessage mine footer={<MockReadReceipt at="9:41 PM" />}>
          got it 🙏
        </MockMessage>
        <TypingIndicator users={[{ userId: "noor", username: "noor.k" }]} />
      </div>
      <MockComposer readOnly />
    </PhoneShell>
  );
}
