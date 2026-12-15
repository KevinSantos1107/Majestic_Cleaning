import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { openCookiePreferences } from "@/lib/consent";
import { smsHref, onSmsClick } from "@/lib/sms";
import { Logo } from "./Logo";
import { FacebookIcon, GoogleIcon, InstagramIcon, SocialLinksRow } from "./SocialLinks";

const fl =
  "inline-flex items-center gap-1 text-sm text-primary-foreground/82 transition-colors duration-200 hover:text-gold";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <footer className="overflow-x-clip border-t border-primary-foreground/14 bg-primary pb-24 text-primary-foreground md:pb-0">
      {/* Editorial Top Strip */}
      <div className="border-b border-primary-foreground/12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground/65 sm:px-6 sm:text-xs">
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
        <div className="grid gap-8 rounded-2xl border border-primary-foreground/15 bg-navy-soft/35 p-4 sm:gap-10 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Brand & Contact Card */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-primary-foreground/14 bg-primary/80 p-5 sm:p-6 md:grid md:grid-cols-12 md:items-start md:gap-6 lg:col-span-4 lg:flex lg:flex-col lg:justify-between lg:gap-0">
            <div className="min-w-0 md:col-span-6 lg:w-full">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <Logo light />
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/30 bg-navy-soft/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold">
                  <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                  Available
                </span>
              </div>

              <p className="mt-4 font-serif text-lg italic text-gold">{company.slogan}</p>

              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                Six years of professional cleaning experience, now offering carpet, upholstery, and
                commercial cleaning. Proudly serving Greater Atlanta.
              </p>

              <div className="mt-5">
                <p className="mb-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
                  Follow &amp; Review
                </p>
                <SocialLinksRow variant="navy" showLabels={false} includeGoogle />
              </div>
            </div>

            <div className="mt-6 min-w-0 space-y-3 border-t border-primary-foreground/12 pt-5 md:col-span-6 md:mt-0 md:border-t-0 md:border-l md:pl-6 md:pt-0 lg:mt-6 lg:w-full lg:border-t lg:border-l-0 lg:pl-0 lg:pt-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
                Contact
              </p>
              <a
                href={smsHref()}
                onClick={onSmsClick("footer")}
                className="flex min-w-0 items-center justify-between gap-2 rounded-full bg-gold px-3.5 py-2.5 text-xs font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold/90 sm:gap-3 sm:px-4 sm:text-sm"
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <MessageSquare className="size-4 shrink-0" aria-hidden />
                  <span className="truncate">Text: {company.smsDisplay}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden />
              </a>

              <a
                href={`mailto:${company.contactEmail}`}
                className="flex items-center gap-2 text-xs text-primary-foreground/82 transition-colors hover:text-gold"
              >
                <Mail className="size-3.5 shrink-0 text-gold" aria-hidden />
                <span className="break-all">{company.contactEmail}</span>
              </a>

              <p className="flex items-center gap-2 text-xs text-primary-foreground/75">
                <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden />
                <span>
                  Service area: {company.city}, {company.region} &amp; surrounding areas
                </span>
              </p>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid min-w-0 gap-8 sm:grid-cols-3 lg:col-span-8 lg:py-2">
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
                    Customer Reviews
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className={fl}>
                    Contact Us
                  </Link>
                </li>
                {socialLinks.googleBusinessUrl && (
                  <li>
                    <a
                      href={socialLinks.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={fl}
                      onClick={() => track("social_click", { network: "Google Reviews" })}
                    >
                      <GoogleIcon className="size-3.5 text-gold" />
                      <span>Google Reviews</span>
                      <ArrowUpRight className="size-3 opacity-70" aria-hidden />
                    </a>
                  </li>
                )}
                {socialLinks.facebookUrl && (
                  <li>
                    <a
                      href={socialLinks.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={fl}
                      onClick={() => track("social_click", { network: "Facebook" })}
                    >
                      <FacebookIcon className="size-3.5 text-gold" />
                      <span>Facebook</span>
                      <ArrowUpRight className="size-3 opacity-70" aria-hidden />
                    </a>
                  </li>
                )}
                {socialLinks.instagramUrl && (
                  <li>
                    <a
                      href={socialLinks.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={fl}
                      onClick={() => track("social_click", { network: "Instagram" })}
                    >
                      <InstagramIcon className="size-3.5 text-gold" />
                      <span>Instagram</span>
                      <ArrowUpRight className="size-3 opacity-70" aria-hidden />
                    </a>
                  </li>
                )}
              </ul>
            </div>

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
                Customer Information
              </h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link to="/faq" className={fl}>
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className={fl}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className={fl}>
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/terms#cancellation-rescheduling" className={fl}>
                    Cancellation Policy
                  </Link>
                </li>
                <li>
                  <Link to="/areas-we-serve" className={fl}>
                    Areas We Serve
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openCookiePreferences}
                    className={`${fl} cursor-pointer text-left`}
                  >
                    Cookie Preferences
                  </button>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-opacity hover:opacity-85"
                  >
                    <span>Free Estimate</span>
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
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:pr-24">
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
              className="cursor-pointer transition-colors hover:text-gold"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
