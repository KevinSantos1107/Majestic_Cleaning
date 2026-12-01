import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";
import type { FaqItem } from "@/data/faq";

export function FaqAccordion({
  items,
  defaultOpenFirst = true,
}: {
  items: FaqItem[];
  defaultOpenFirst?: boolean;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpenFirst && items.length > 0 ? "f-0" : undefined}
      className="space-y-3"
    >
      {items.map((f, i) => (
        <AccordionItem
          key={f.q}
          value={`f-${i}`}
          className="group rounded-xl border border-border/90 bg-card px-5 shadow-[0_2px_8px_rgba(16,29,53,0.03)] transition-all duration-200 hover:border-gold/55 data-[state=open]:border-gold/75 data-[state=open]:shadow-[0_12px_28px_-16px_rgba(16,29,53,0.16)] sm:px-6"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex flex-1 cursor-pointer items-center justify-between gap-4 py-4.5 text-left font-serif text-[1.0625rem] font-semibold leading-snug text-primary transition-colors hover:text-primary/85 sm:py-5 sm:text-lg [&[data-state=open]_.faq-chevron-pill]:bg-primary [&[data-state=open]_.faq-chevron-pill]:text-gold [&[data-state=open]_svg]:rotate-180">
              <span>{f.q}</span>
              <span
                aria-hidden
                className="faq-chevron-pill flex size-8 shrink-0 items-center justify-center rounded-full border border-border/80 bg-secondary text-primary transition-colors duration-200 group-hover:border-gold/50"
              >
                <ChevronDown className="size-4 transition-transform duration-200" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionContent className="pb-5 pt-0.5 text-[0.95rem] leading-relaxed text-ink">
            {f.a}
            {f.pending && (
              <span className="mt-2.5 block text-xs italic text-muted-foreground">
                Answer pending final confirmation.
              </span>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export const faqLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items
    .filter((f) => !f.pending)
    .map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
});
