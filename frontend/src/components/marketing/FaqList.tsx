"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/marketing/faq";
import { cn } from "@/lib/utils";

function FaqRow({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-medium tracking-[-0.015em] outline-none focus-visible:text-primary"
        >
          {item.question}
          <span
            aria-hidden="true"
            className={cn(
              "grid size-6 shrink-0 place-items-center transition-[rotate,color] duration-200 ease-out-strong",
              open ? "rotate-45 text-pub-blue" : "pointer-fine:group-hover:text-pub-blue",
            )}
          >
            <Plus className="size-6" />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-out-strong",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 text-pretty text-lg leading-relaxed text-muted-foreground">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqList({
  items,
  className,
  defaultOpen = null,
}: {
  items: FaqItem[];
  className?: string;
  /** Index of the answer that starts open, or null for all closed. */
  defaultOpen?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  return (
    <div className={cn("border-t border-border", className)}>
      {items.map((item, i) => (
        <FaqRow
          key={item.question}
          item={item}
          open={openIndex === i}
          onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
        />
      ))}
    </div>
  );
}
