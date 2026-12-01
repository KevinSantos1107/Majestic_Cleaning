import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, ImagePlus, Loader2, X } from "lucide-react";
import { services } from "@/data/services";
import {
  estimateSchema,
  MAX_PHOTOS,
  MAX_PHOTO_BYTES,
  PHOTO_TYPES,
  roomsApplies,
} from "@/lib/validation";
import { track } from "@/lib/analytics";
import { SmsButton } from "./SmsButton";

const field =
  "mt-1.5 block w-full rounded-md border border-input bg-background px-3.5 py-3 text-base text-primary placeholder:text-muted-foreground focus-visible:border-gold-deep focus-visible:outline-2 focus-visible:outline-gold/40";
const labelCls = "text-sm font-semibold text-primary";

const FIELD_LABELS: Record<string, string> = {
  fullName: "Full Name",
  phone: "Phone Number",
  email: "Email Address",
  zip: "ZIP Code",
  service: "Service Needed",
  preferredDate: "Preferred Date",
};

export function EstimateForm({ defaultService = "" }: { defaultService?: string }) {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get("service") ?? "";
  const matchedQueryService =
    services.find(
      (s) => s.slug === queryService || s.name.toLowerCase() === queryService.toLowerCase(),
    )?.name ?? "";

  const [service, setService] = useState(defaultService || matchedQueryService);
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photoError, setPhotoError] = useState("");
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!defaultService && matchedQueryService) {
      setService(matchedQueryService);
    }
  }, [defaultService, matchedQueryService]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [photos]);

  const today = new Date().toISOString().slice(0, 10);

  function addPhotos(list: FileList | null) {
    setPhotoError("");
    if (!list) return;
    const next = [...photos];
    for (const f of Array.from(list)) {
      if (!PHOTO_TYPES.includes(f.type)) {
        setPhotoError("Please upload JPG, PNG, WEBP, or HEIC images.");
        continue;
      }
      if (f.size > MAX_PHOTO_BYTES) {
        setPhotoError("Each photo must be 10 MB or smaller.");
        continue;
      }
      if (next.length >= MAX_PHOTOS) {
        setPhotoError(`You can attach up to ${MAX_PHOTOS} photos.`);
        break;
      }
      next.push({ file: f, url: URL.createObjectURL(f) });
    }
    setPhotos(next);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    const form = e.currentTarget;
    const raw = new FormData(form);
    const get = (k: string) => String(raw.get(k) ?? "");
    const parsed = estimateSchema.safeParse({
      fullName: get("fullName"),
      phone: get("phone"),
      email: get("email"),
      zip: get("zip"),
      service: get("service"),
      rooms: get("rooms"),
      preferredDate: get("preferredDate"),
      details: get("details"),
    });

    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "");
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      const keys = Object.keys(errs);
      if (keys.length > 1) {
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
      } else {
        form.querySelector<HTMLElement>(`[name="${keys[0] ?? ""}"]`)?.focus();
      }
      return;
    }

    setErrors({});
    raw.delete("photos");
    photos.forEach((p) => raw.append("photos", p.file));

    setSubmitting(true);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        body: raw,
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error || "We couldn't send your request. Please try again or text us.");
        return;
      }
      track("form_submit", { service: parsed.data.service });
      track("estimate_request", { service: parsed.data.service });
      setDone(true);
    } catch {
      setServerError("Network error while sending your request. Please try again or text us.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div role="status" className="rounded-lg border border-gold bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-gold-deep" aria-hidden />
        <p className="mt-4 font-serif text-xl text-primary">
          Thank you for contacting Majestic Cleaning Services! Your estimate request has been
          received. We appreciate your interest and will be in touch soon.
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] && (
      <p id={`${k}-err`} className="mt-1 text-sm text-destructive">
        {errors[k]}
      </p>
    );
  const aria = (k: string) =>
    errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {};

  const errorEntries = Object.entries(errors);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track("form_start");
        }
      }}
      className="grid gap-5 rounded-lg border border-border bg-card p-6 sm:grid-cols-2 sm:p-8"
      aria-label="Request your free estimate"
    >
      {errorEntries.length > 1 && (
        <div
          ref={errorSummaryRef}
          role="alert"
          tabIndex={-1}
          aria-labelledby="estimate-error-summary-title"
          className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm outline-none sm:col-span-2"
        >
          <p id="estimate-error-summary-title" className="font-semibold text-destructive">
            Please fix {errorEntries.length} fields before submitting:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorEntries.map(([k, msg]) => (
              <li key={k}>
                <a
                  href={`#${k}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(k)?.focus();
                  }}
                  className="font-medium text-primary underline underline-offset-2 hover:text-destructive"
                >
                  {FIELD_LABELS[k] ?? k}: {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="fullName" className={labelCls}>
          Full Name *
        </label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="name"
          className={field}
          required
          {...aria("fullName")}
        />
        {err("fullName")}
      </div>

      <div>
        <label htmlFor="phone" className={labelCls}>
          Phone Number *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={field}
          required
          {...aria("phone")}
        />
        {err("phone")}
      </div>

      <div>
        <label htmlFor="email" className={labelCls}>
          Email Address <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={field}
          {...aria("email")}
        />
        {err("email")}
      </div>

      <div>
        <label htmlFor="zip" className={labelCls}>
          ZIP Code *
        </label>
        <input
          id="zip"
          name="zip"
          inputMode="numeric"
          autoComplete="postal-code"
          className={field}
          required
          {...aria("zip")}
        />
        {err("zip")}
      </div>

      <div>
        <label htmlFor="service" className={labelCls}>
          Service Needed *
        </label>
        <select
          id="service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={field}
          required
          {...aria("service")}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
        {err("service")}
      </div>

      <div>
        <label htmlFor="preferredDate" className={labelCls}>
          Preferred Date *
        </label>
        <input
          id="preferredDate"
          name="preferredDate"
          type="date"
          min={today}
          className={field}
          required
          {...aria("preferredDate")}
        />
        {err("preferredDate")}
      </div>

      {roomsApplies(service) && (
        <div className="sm:col-span-2">
          <label htmlFor="rooms" className={labelCls}>
            Number of Rooms/Areas
          </label>
          <input
            id="rooms"
            name="rooms"
            placeholder="e.g. 3 bedrooms and a hallway"
            className={field}
          />
        </div>
      )}

      <div className="sm:col-span-2">
        <label htmlFor="details" className={labelCls}>
          Additional Details <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea id="details" name="details" rows={4} maxLength={2000} className={field} />
      </div>

      <div className="sm:col-span-2">
        <span className={labelCls}>
          Upload Photos{" "}
          <span className="font-normal text-muted-foreground">
            (optional, up to {MAX_PHOTOS}, 10 MB each)
          </span>
        </span>
        <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-input px-4 py-6 text-sm font-medium text-primary hover:border-gold-deep focus-within:outline-2 focus-within:outline-gold">
          <ImagePlus className="size-5 text-gold-deep" aria-hidden /> Add photos
          <input
            type="file"
            accept={PHOTO_TYPES.join(",")}
            multiple
            className="sr-only"
            onChange={(e) => {
              addPhotos(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        {photoError && (
          <p role="alert" className="mt-1 text-sm text-destructive">
            {photoError}
          </p>
        )}
        {photos.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-3">
            {photos.map((p, i) => (
              <li key={p.url} className="relative">
                <img
                  src={p.url}
                  alt={`Selected photo ${i + 1}`}
                  className="size-20 rounded-md object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhotos(photos.filter((x) => x !== p))}
                  aria-label={`Remove photo ${i + 1}`}
                  className="absolute -right-2 -top-2 flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-destructive sm:col-span-2">
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft disabled:opacity-70"
        >
          {submitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Request Your Free Estimate
        </button>
        <span className="text-sm text-muted-foreground">or</span>
        <SmsButton location="form" />
      </div>

      <p className="text-xs text-muted-foreground sm:col-span-2">
        By submitting this form, you agree that we may use your contact details and uploaded photos
        to prepare your free cleaning estimate. See our{" "}
        <Link
          to="/privacy-policy"
          className="text-primary underline underline-offset-2 hover:text-gold-deep"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
