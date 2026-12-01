import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, Settings2, X } from "lucide-react";
import { CONSENT_EVENTS, getConsent, saveConsent } from "@/lib/consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    if (!existing) {
      setVisible(true);
    } else {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    }

    const onOpen = () => {
      const current = getConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setCustomizing(true);
      setVisible(true);
    };

    window.addEventListener(CONSENT_EVENTS.OPEN, onOpen);
    return () => window.removeEventListener(CONSENT_EVENTS.OPEN, onOpen);
  }, []);

  if (!visible) return null;

  function acceptAll() {
    saveConsent({ analytics: true, marketing: true });
    setVisible(false);
    setCustomizing(false);
  }

  function essentialOnly() {
    saveConsent({ analytics: false, marketing: false });
    setVisible(false);
    setCustomizing(false);
  }

  function savePreferences() {
    saveConsent({ analytics, marketing });
    setVisible(false);
    setCustomizing(false);
  }

  return (
    <div
      role="dialog"
      aria-modal={customizing ? "true" : "false"}
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-4 z-50 mx-auto max-w-4xl px-4 lg:bottom-6"
    >
      <div className="rounded-lg border border-gold/50 bg-background p-5 shadow-soft sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-gold-deep">
              <Cookie className="size-4" aria-hidden />
            </span>
            <div>
              <h2
                id="cookie-banner-title"
                className="font-sans text-base font-semibold text-primary"
              >
                Your Privacy &amp; Cookie Choices
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink">
                We use strictly necessary storage to keep your preferences and secure estimate
                submissions. With your permission, we also use optional analytics and marketing tags
                to measure site performance. Read our{" "}
                <Link
                  to="/privacy-policy"
                  className="font-medium text-primary underline underline-offset-2 hover:text-gold-deep"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
          {getConsent() && (
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setCustomizing(false);
              }}
              aria-label="Close cookie preferences"
              className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-primary"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {customizing && (
          <div className="mt-4 space-y-3 rounded-md border border-border bg-secondary p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-primary">Strictly Necessary</p>
                <p className="text-xs text-muted-foreground">
                  Required for core site functionality, security, and saving your consent choice.
                </p>
              </div>
              <span className="rounded bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                Always Active
              </span>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-border pt-3">
              <div>
                <span className="block text-sm font-semibold text-primary">
                  Analytics (GA4 / Tag Manager)
                </span>
                <span className="block text-xs text-muted-foreground">
                  Helps us understand page visits, SMS clicks, and estimate form completions without
                  selling data.
                </span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="size-4 accent-primary"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-border pt-3">
              <div>
                <span className="block text-sm font-semibold text-primary">
                  Marketing &amp; Conversion Measurement
                </span>
                <span className="block text-xs text-muted-foreground">
                  Used only if Meta Pixel or Google Ads conversion tags are enabled by Majestic
                  Cleaning Services.
                </span>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="size-4 accent-primary"
              />
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          {!customizing ? (
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-xs font-semibold text-ink hover:bg-secondary hover:text-primary"
            >
              <Settings2 className="size-3.5" aria-hidden />
              Manage Preferences
            </button>
          ) : (
            <button
              type="button"
              onClick={savePreferences}
              className="rounded-md border border-primary px-4 py-2 text-xs font-semibold text-primary hover:bg-secondary"
            >
              Save Preferences
            </button>
          )}
          <button
            type="button"
            onClick={essentialOnly}
            className="rounded-md border border-border px-4 py-2 text-xs font-semibold text-primary hover:bg-secondary"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className="rounded-md bg-gold px-4 py-2 text-xs font-semibold text-primary hover:bg-gold/90"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
