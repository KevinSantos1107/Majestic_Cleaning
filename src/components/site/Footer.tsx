import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { activeAreas } from "@/data/service-areas";
import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { openCookiePreferences } from "@/lib/consent";
import { smsHref, onSmsClick } from "@/lib/sms";
import { Logo } from "./Logo";

const fl = "text-sm text-primary-foreground/85 transition-colors hover:text-gold";

export function Footer() {
  const socials = [
    { label: "Google Business Profile", url: socialLinks.googleBusinessUrl },
    { label: "Facebook", url: socialLinks.facebookUrl },
    { label: "Instagram", url: socialLinks.instagramUrl },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

  return (
    <footer className="bg-primary pb-24 text-primary-foreground lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 font-serif text-lg italic text-gold">{company.slogan}</p>
          <p className="mt-3 text-sm text-primary-foreground/85">
            Text us:{" "}
            <a
              href={smsHref()}
              onClick={onSmsClick("footer")}
              className="font-semibold text-primary-foreground underline-offset-4 hover:underline"
            >
              {company.smsDisplay}
            </a>
            <span className="block text-xs text-primary-foreground/65">Text messages only</span>
          </p>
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

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Services
          </h2>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className={fl}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Company
          </h2>
          <ul className="mt-4 space-y-2">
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
              <Link to="/contact" className={fl}>
                Get a Free Estimate
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Areas We Serve
          </h2>
          <ul className="mt-4 space-y-2">
            {activeAreas().map((a) => (
              <li key={a.slug} className="text-sm text-primary-foreground/85">
                {a.name}
              </li>
            ))}
            <li>
              <Link to="/areas-we-serve" className={fl}>
                View all areas
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-primary-foreground/75 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold">
              Terms &amp; Conditions
            </Link>
            <button type="button" onClick={openCookiePreferences} className="hover:text-gold">
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
