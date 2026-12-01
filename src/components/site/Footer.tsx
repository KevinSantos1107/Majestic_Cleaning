import { ArrowUp, ArrowUpRight, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { activeAreas } from "@/data/service-areas";
import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { openCookiePreferences } from "@/lib/consent";
import { smsHref, onSmsClick } from "@/lib/sms";
import { Logo } from "./Logo";

const fl =
  "inline-flex items-center gap-1 text-sm text-primary-foreground/82 transition-colors duration-200 hover:text-gold";

export function Footer() {
  const socials = [
    { label: "Google Business Profile", url: socialLinks.googleBusinessUrl },
    { label: "Facebook", url: socialLinks.facebookUrl },
    { label: "Instagram", url: socialLinks.instagramUrl },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-primary-foreground/14 bg-primary pb-24 text-primary-foreground md:pb-0">
      {/* Editorial Top Strip */}
      <div className="border-b border-primary-foreground/12">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground/65 sm:px-6 sm:text-xs">
          <span>
            GREATER <span className="text-gold">ATLANTA</span>, GA
          </span>
          <span className="hidden text-primary-foreground/55 md:inline">
            RESIDENTIAL · CARPET · UPHOLSTERY · COMMERCIAL
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-primary-foreground/85 transition-colors hover:text-gold"
          >
            <span>Back to top</span>
            <span
              aria-hidden
              className="flex size-6 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-gold"
            >
              <ArrowUp className="size-3" />
            </span>
          </button>
        </div>
      </div>

      {/* Main Architectural Footer Frame */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-10 rounded-2xl border border-primary-foreground/15 bg-navy-soft/35 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Brand & SMS Concierge Card */}
          <div className="flex flex-col justify-between rounded-xl border border-primary-foreground/14 bg-primary/80 p-6 lg:col-span-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <Logo light />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-navy-soft/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold">
                  <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                  Available
                </span>
              </div>

              <p className="mt-4 font-serif text-lg italic text-gold">{company.slogan}</p>

              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                Six years keeping Greater Atlanta homes, carpets, upholstery, and workplaces
                spotless.
              </p>
            </div>

            <div className="mt-6 border-t border-primary-foreground/12 pt-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
                Text Messages Only
              </p>
              <a
                href={smsHref()}
                onClick={onSmsClick("footer")}
                className="mt-2.5 flex items-center justify-between gap-3 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold/90"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="size-4" aria-hidden />
                  <span>Text {company.smsDisplay}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden />
              </a>

              {socials.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={fl}
                        onClick={() => track("social_click", { network: s.label })}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8 lg:py-2">
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className={fl}>
                      <span>{s.name}</span>
                      {s.isNew && (
                        <span className="rounded-full bg-gold/20 px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-wider text-gold">
                          New
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link to="/about-us" className={fl}>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/our-work" className={fl}>
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link to="/reviews" className={fl}>
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className={fl}>
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-opacity hover:opacity-85"
                  >
                    <span>Get a Free Estimate</span>
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Areas We Serve
              </h2>
              <ul className="mt-4 space-y-2.5">
                {activeAreas().map((a) => (
                  <li key={a.slug} className="text-sm text-primary-foreground/82">
                    {a.name}
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    to="/areas-we-serve"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-opacity hover:opacity-85"
                  >
                    <span>View all areas</span>
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-primary-foreground/12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-gold">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="transition-colors hover:text-gold"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
