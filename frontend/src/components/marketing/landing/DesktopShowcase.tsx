import AppPreview from "@/components/marketing/AppPreview";
import { Container, lead, titleLg } from "@/components/marketing/primitives";
import { cn } from "@/lib/utils";

/** The real app UI on made-up messages, for pressing. */
export default function DesktopShowcase() {
  return (
    <section aria-labelledby="app-heading" className="py-24 sm:py-36">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="app-heading" className={titleLg}>
            This is the app. Press it.
          </h2>
          <p className={cn(lead, "mt-4")}>Made-up friends, real screens. They write back.</p>
        </div>
        <div className="dark mt-10 sm:mt-14">
          <AppPreview />
        </div>
      </Container>
    </section>
  );
}
