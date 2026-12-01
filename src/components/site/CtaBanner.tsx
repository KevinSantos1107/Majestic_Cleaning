import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { SmsButton } from "./SmsButton";

export function CtaBanner({
  title = "Ready for a Cleaner Space?",
  text = "Send us a text with a few details about your space — your estimate is free.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(191,169,114,0.16),transparent_60%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <Reveal variant="scale-in">
          <div className="rounded-2xl border border-primary-foreground/15 bg-navy-soft/40 px-6 py-12 backdrop-blur-xs sm:px-12 sm:py-16">
            <span className="mx-auto block h-px w-16 bg-gold" aria-hidden />
            <h2 className="mt-6 text-3xl font-semibold text-primary-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">{text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <SmsButton location="final_cta" />
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/40 px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Request Your Free Estimate
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
