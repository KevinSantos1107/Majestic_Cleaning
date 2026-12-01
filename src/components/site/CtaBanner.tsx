import { Link } from "react-router-dom";
import { CrownMotif } from "./CrownMotif";
import { Reveal } from "./Reveal";
import { SmsButton } from "./SmsButton";

export function CtaBanner({
  title = "Six Years in Atlanta. Ready in One Text.",
  text = "Text us a quick note or photo of your space — we'll reply directly with a clear, free estimate for your Atlanta home or business.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="border-t border-gold/25 bg-primary">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <Reveal variant="fade-up">
          <div className="mx-auto flex items-center justify-center gap-3 text-gold" aria-hidden>
            <span className="h-px w-10 bg-gold/45" />
            <CrownMotif className="size-5" />
            <span className="h-px w-10 bg-gold/45" />
          </div>
          <h2 className="mt-6 text-3xl font-semibold text-primary-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <SmsButton location="final_cta" />
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary-foreground/35 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:border-gold/70 hover:bg-primary-foreground/5"
            >
              Request Your Free Estimate
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
