import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion
      type="single"
      collapsible
      className="divide-y divide-border rounded-lg border border-border bg-card"
    >
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`f-${i}`} className="border-0 px-5">
          <AccordionTrigger className="py-5 text-left font-serif text-lg font-semibold text-primary hover:no-underline">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-base leading-relaxed text-ink">
            {f.a}
            {f.pending && (
              <span className="mt-2 block text-xs italic text-muted-foreground">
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
