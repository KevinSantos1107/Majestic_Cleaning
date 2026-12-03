import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, CheckCircle2, ImagePlus, Loader2, X } from "lucide-react";
import { services } from "@/data/services";
import { compressPhotoForUpload } from "@/lib/image-compress";
import {
  ESTIMATE_SERVICE_OPTIONS,
  estimateSchema,
  getLocalTodayIso,
  isAllowedPhotoFile,
  MAX_PHOTOS,
  MAX_PHOTO_BYTES,
  MAX_TOTAL_UPLOAD_BYTES,
  PHOTO_ACCEPT,
} from "@/lib/validation";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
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
  preferredDate: "Preferred Service Date",
};

const SUBMISSION_LOG_KEY = "majestic_estimate_submissions_v1";
const SUBMISSION_WINDOW_MS = 15 * 60 * 1000;
const MAX_CLIENT_SUBMISSIONS = 2;

function getRecentSubmissions(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(SUBMISSION_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const cutoff = Date.now() - SUBMISSION_WINDOW_MS;
    return parsed.filter((t): t is number => typeof t === "number" && t > cutoff);
  } catch {
    return [];
  }
}

function recordSubmission(): number {
  const next = [...getRecentSubmissions(), Date.now()];
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(SUBMISSION_LOG_KEY, JSON.stringify(next));
    } catch {
      // Ignore restricted storage errors.
    }
  }
  return next.length;
}

export function EstimateForm({ defaultService = "" }: { defaultService?: string }) {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get("service") ?? "";
  const matchedQueryService =
    services.find(
      (s) => s.slug === queryService || s.name.toLowerCase() === queryService.toLowerCase(),
    )?.name ?? "";

  const initialService = defaultService || matchedQueryService;
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : [],
  );
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [photoConsent, setPhotoConsent] = useState(false);
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [compressingPhotos, setCompressingPhotos] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photoError, setPhotoError] = useState("");
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [recentSubmissionCount, setRecentSubmissionCount] = useState(
    () => getRecentSubmissions().length,
  );
  const started = useRef(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(true);
  const photosRef = useRef(photos);
  photosRef.current = photos;

  useEffect(() => {
    if (!defaultService && matchedQueryService) {
      setSelectedServices((prev) =>
        prev.includes(matchedQueryService) ? prev : [...prev, matchedQueryService],
      );
    }
  }, [defaultService, matchedQueryService]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      photosRef.current.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, []);

  useEffect(() => {
    if (!done || !successRef.current) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    successRef.current.focus({ preventScroll: true });
    if (typeof successRef.current.scrollIntoView === "function") {
      successRef.current.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "center",
      });
    }
  }, [done]);

  const today = getLocalTodayIso();

  function toggleService(option: string) {
    setSelectedServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option],
    );
  }

  function removePhoto(target: { file: File; url: string }) {
    URL.revokeObjectURL(target.url);
    setPhotos((prev) => prev.filter((x) => x !== target));
    setPhotoError("");
  }

  async function addPhotos(list: FileList | null) {
    setPhotoError("");
    if (!list || list.length === 0) return;

    const current = [...photosRef.current];
    let totalBytes = current.reduce((sum, p) => sum + p.file.size, 0);

    setCompressingPhotos(true);
    try {
      const added: { file: File; url: string }[] = [];
      for (const f of Array.from(list)) {
        if (!isAllowedPhotoFile(f)) {
          setPhotoError("Please upload JPG, PNG, WEBP, or HEIC images.");
          continue;
        }
        if (f.size > MAX_PHOTO_BYTES) {
          setPhotoError("Each photo must be 10 MB or smaller.");
          continue;
        }
        if (current.length + added.length >= MAX_PHOTOS) {
          setPhotoError(`You can attach up to ${MAX_PHOTOS} photos.`);
          break;
        }
        const processed = await compressPhotoForUpload(f);
        if (!mountedRef.current) {
          added.forEach((p) => URL.revokeObjectURL(p.url));
          return;
        }
        if (totalBytes + processed.size > MAX_TOTAL_UPLOAD_BYTES) {
          setPhotoError(
            "Combined photo size must be 3.8 MB or smaller. Please choose fewer or smaller photos.",
          );
          continue;
        }
        totalBytes += processed.size;
        added.push({ file: processed, url: URL.createObjectURL(processed) });
      }
      if (added.length > 0) {
        setPhotos((prev) => [...prev, ...added]);
      }
    } finally {
      setCompressingPhotos(false);
    }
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
      service: selectedServices,
      rooms: get("rooms"),
      preferredDate: get("preferredDate"),
      details: get("details"),
      marketingConsent,
      photoConsent,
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
        const firstKey = keys[0] ?? "";
        if (firstKey === "service") {
          form.querySelector<HTMLElement>("#service input")?.focus();
        } else {
          form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
        }
      }
      return;
    }

    if (getRecentSubmissions().length >= MAX_CLIENT_SUBMISSIONS) {
      setServerError(
        "You've recently submitted multiple estimate requests. Please text us directly for any updates.",
      );
      return;
    }

    const totalPhotoBytes = photos.reduce((sum, p) => sum + p.file.size, 0);
    if (totalPhotoBytes > MAX_TOTAL_UPLOAD_BYTES) {
      setPhotoError(
        "Combined photo size must be 3.8 MB or smaller. Please remove a photo before submitting.",
      );
      return;
    }

    setErrors({});
    raw.delete("service");
    parsed.data.service.forEach((item) => raw.append("service", item));
    raw.set("marketingConsent", parsed.data.marketingConsent ? "true" : "false");
    raw.set("photoConsent", parsed.data.photoConsent ? "true" : "false");
    raw.delete("photos");
    photos.forEach((p) => raw.append("photos", p.file));

    setSubmitting(true);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        body: raw,
      });
      if (res.status === 413) {
        setServerError(
          "The attached photos are too large to upload together. Please remove a photo or text them to us directly.",
        );
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error || "We couldn't send your request. Please try again or text us.");
        return;
      }
      const serviceSummary = parsed.data.service.join(", ");
      track("form_submit", { service: serviceSummary });
      track("estimate_request", { service: serviceSummary });
      photosRef.current.forEach((p) => URL.revokeObjectURL(p.url));
      setPhotos([]);
      setRecentSubmissionCount(recordSubmission());
      setDone(true);
    } catch {
      setServerError("Network error while sending your request. Please try again or text us.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForAnotherRequest() {
    setSelectedServices(initialService ? [initialService] : []);
    setMarketingConsent(false);
    setPhotoConsent(false);
    setErrors({});
    setPhotoError("");
    setServerError("");
    setDone(false);
  }

  if (done) {
    const canSendAnother = recentSubmissionCount < MAX_CLIENT_SUBMISSIONS;
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="scroll-mt-24 rounded-xl border border-gold bg-card p-8 text-center shadow-xs outline-none sm:p-12"
      >
        <CheckCircle2 className="mx-auto size-11 text-gold-deep" aria-hidden />
        <h2 className="mt-4 font-serif text-2xl font-semibold text-primary">
          Estimate Request Received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink">
          Thank you for your request! Our team will contact you to confirm your service details and
          availability.
        </p>
        {!canSendAnother && (
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Need to add details or make a quick change? Please text us directly for the fastest
            reply.
          </p>
        )}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SmsButton location="form_success" />
          {canSendAnother && (
            <button
              type="button"
              onClick={resetForAnotherRequest}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              Send another request
            </button>
          )}
        </div>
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
      className="relative grid gap-5 overflow-hidden rounded-lg border border-border bg-card p-4 sm:grid-cols-2 sm:p-8"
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
                    if (k === "service") {
                      document.querySelector<HTMLElement>("#service input")?.focus();
                    } else {
                      document.getElementById(k)?.focus();
                    }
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

      <div className="min-w-0">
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

      <div className="min-w-0">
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

      <div className="min-w-0">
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

      <div className="min-w-0">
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

      <fieldset
        id="service"
        className="min-w-0 sm:col-span-2"
        aria-invalid={Boolean(errors["service"])}
        aria-describedby={errors["service"] ? "service-err" : undefined}
      >
        <legend className={labelCls}>
          Service Needed *{" "}
          <span className="font-normal text-muted-foreground">(select one or more)</span>
        </legend>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {ESTIMATE_SERVICE_OPTIONS.map((option) => {
            const checked = selectedServices.includes(option);
            return (
              <label
                key={option}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-2.5 text-sm font-medium transition-colors",
                  checked
                    ? "border-gold-deep bg-secondary/80 text-primary"
                    : "border-input bg-background text-ink hover:border-gold/60",
                )}
              >
                <input
                  type="checkbox"
                  name="service"
                  value={option}
                  checked={checked}
                  onChange={() => toggleService(option)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={cn(
                    "flex size-4.5 shrink-0 items-center justify-center rounded border transition-colors",
                    checked
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted-foreground/50 bg-background",
                  )}
                >
                  {checked && <Check className="size-3" strokeWidth={3} />}
                </span>
                <span>{option}</span>
              </label>
            );
          })}
        </div>
        {err("service")}
      </fieldset>

      <div className="min-w-0">
        <label htmlFor="rooms" className={labelCls}>
          Number of Rooms or Areas{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="rooms"
          name="rooms"
          placeholder="e.g. 3 bedrooms and a hallway"
          className={field}
        />
      </div>

      <div className="min-w-0">
        <label htmlFor="preferredDate" className={labelCls}>
          Preferred Service Date{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="preferredDate"
          name="preferredDate"
          type="date"
          min={today}
          className={field}
          {...aria("preferredDate")}
        />
        {err("preferredDate")}
      </div>

      <div className="min-w-0 sm:col-span-2">
        <label htmlFor="details" className={labelCls}>
          Additional Information{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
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
          {compressingPhotos ? (
            <>
              <Loader2 className="size-5 animate-spin text-gold-deep" aria-hidden /> Optimizing
              photos...
            </>
          ) : (
            <>
              <ImagePlus className="size-5 text-gold-deep" aria-hidden /> Add photos
            </>
          )}
          <input
            type="file"
            accept={PHOTO_ACCEPT}
            multiple
            disabled={compressingPhotos}
            className="sr-only"
            onChange={(e) => {
              void addPhotos(e.target.files);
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
                  onClick={() => removePhoto(p)}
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

      <div className="space-y-3 sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border/80 bg-secondary/40 p-3.5 text-xs leading-relaxed text-ink">
          <input
            type="checkbox"
            name="marketingConsent"
            checked={marketingConsent}
            onChange={(e) => setMarketingConsent(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-primary"
          />
          <span>
            I would like to receive exclusive offers, promotions and cleaning tips from Majestic
            Cleaning Services by email. I understand that I may unsubscribe at any time.{" "}
            <span className="text-muted-foreground">(Optional)</span>
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border/80 bg-secondary/40 p-3.5 text-xs leading-relaxed text-ink">
          <input
            type="checkbox"
            name="photoConsent"
            checked={photoConsent}
            onChange={(e) => setPhotoConsent(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-primary"
          />
          <span>
            I authorize Majestic Cleaning Services to use before-and-after photographs of the areas
            cleaned for promotional purposes, including its website, social media and advertising
            materials. No personal identifying information will be intentionally disclosed. This
            authorization is voluntary and is not a condition of receiving cleaning services.{" "}
            <span className="text-muted-foreground">(Optional)</span>
          </span>
        </label>
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-destructive sm:col-span-2">
          {serverError}
        </p>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={submitting || compressingPhotos}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft disabled:opacity-70 sm:w-auto"
        >
          {submitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Request My Free Estimate
        </button>
      </div>

      <p className="text-xs text-muted-foreground sm:col-span-2">
        By submitting this form, I acknowledge the{" "}
        <Link
          to="/privacy-policy"
          className="text-primary underline underline-offset-2 hover:text-gold-deep"
        >
          Privacy Policy
        </Link>{" "}
        and agree to be contacted regarding my service request.
      </p>
    </form>
  );
}
