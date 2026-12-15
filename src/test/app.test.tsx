import { Readable } from "node:stream";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, beforeEach, vi } from "vitest";
import { App } from "@/App";
import { getBeforeAfterServices, services } from "@/data/services";
import { socialLinks } from "@/data/social-links";
import { track, trackPageView } from "@/lib/analytics";
import { saveConsent } from "@/lib/consent";
import { getLocalTodayIso, isAllowedPhotoFile } from "@/lib/validation";
import {
  createEstimateHandler,
  detectImageMimeType,
  escapeHtml,
  isAllowedImageSignature,
  validateEstimateFields,
} from "../../api/estimate.js";

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("Majestic Cleaning Services App", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    (window as unknown as { dataLayer?: unknown[] }).dataLayer = [];
    window.scrollTo = vi.fn();
  });

  it("renders the Home page with H1, skip link, clean 2026 badge, 7 services, SMS-only links, and no Lovable text", () => {
    const { container } = renderRoute("/");
    expect(screen.getByRole("link", { name: /Skip to main content/i })).toHaveAttribute(
      "href",
      "#main",
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Professional Carpet, Upholstery & Home Cleaning in Atlanta/i,
    );
    expect(container.textContent).not.toMatch(/lovable/i);
    expect(container.textContent).not.toContain("[2026]");
    expect(container.querySelectorAll('a[href^="tel:"]').length).toBe(0);
    expect(container.querySelectorAll('a[href^="sms:"]').length).toBeGreaterThan(0);

    for (const s of services) {
      expect(screen.getAllByText(s.name).length).toBeGreaterThan(0);
    }

    const newServicesRegion = container.querySelector("#now-offering");
    expect(newServicesRegion).not.toBeNull();
    const newScope = within(newServicesRegion as HTMLElement);
    expect(newScope.getByRole("link", { name: /Carpet Cleaning/i })).toHaveAttribute(
      "href",
      "/services/carpet-cleaning",
    );
    expect(newScope.getByRole("link", { name: /Upholstery Cleaning/i })).toHaveAttribute(
      "href",
      "/services/upholstery-cleaning",
    );
    expect(newScope.getByRole("link", { name: /Commercial Cleaning/i })).toHaveAttribute(
      "href",
      "/services/commercial-cleaning",
    );
  });

  it("renders About Us with the official story, editorial standard card, and Privacy Policy without Lovable", () => {
    const { container: aboutContainer } = renderRoute("/about-us");
    expect(aboutContainer.textContent).toContain("A Legacy of Care, A Commitment to Excellence");
    expect(aboutContainer.textContent).toContain("Built on Trust, Detail & Consistency");
    expect(aboutContainer.textContent).not.toMatch(/lovable/i);

    const { container: privacyContainer } = renderRoute("/privacy-policy");
    expect(privacyContainer.textContent).toContain(
      "Effective as of the official launch of this website",
    );
    expect(privacyContainer.textContent).toContain("Strictly Necessary Storage");
    expect(privacyContainer.textContent).toContain("Zelle and cash");
    expect(privacyContainer.textContent).toContain("Majestic.cleaning.nadia@gmail.com");
    expect(privacyContainer.textContent).not.toMatch(/lovable/i);
  });

  it("renders all 7 service detail pages without empty gallery placeholders", () => {
    for (const s of services) {
      const { container, unmount } = renderRoute(`/services/${s.slug}`);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(s.h1);
      expect(container.textContent).not.toMatch(/Client job photo #\d+ coming soon/i);
      if (s.slug === "commercial-cleaning") {
        expect(container.textContent).toContain("Your Commercial Cleaning visit");
        expect(container.textContent).toContain("Commercial Cleaning Photo Gallery");
        expect(container.textContent).toContain("Let’s Talk About Your Space");
      }
      unmount();
    }
  });

  it("hides CookieBanner on initial hero landing, reveals it on scroll, and gates analytics tracking", () => {
    Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
    renderRoute("/");
    expect(screen.queryByText(/Cookies & Privacy/i)).not.toBeInTheDocument();

    track("sms_click", { location: "hero" });
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(0);

    Object.defineProperty(window, "scrollY", { value: 220, writable: true, configurable: true });
    fireEvent.scroll(window);
    expect(screen.getByText(/Cookies & Privacy/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Accept All/i }));
    expect(screen.queryByText(/Cookies & Privacy/i)).not.toBeInTheDocument();

    track("sms_click", { location: "hero" });
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(1);

    // Rapid duplicate within 400ms is deduplicated
    track("sms_click", { location: "hero" });
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(1);

    // SPA page_view tracks route changes after consent and deduplicates rapid repeats
    trackPageView("/services/carpet-cleaning", "Carpet Cleaning");
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(2);
    trackPageView("/services/carpet-cleaning", "Carpet Cleaning");
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(2);
  });

  it("marks page siblings inert while CookieBanner preferences dialog is open", () => {
    Object.defineProperty(window, "scrollY", { value: 220, writable: true, configurable: true });
    const { container } = renderRoute("/");
    const main = container.querySelector("main");
    expect(main).not.toHaveAttribute("inert");

    fireEvent.click(screen.getByRole("button", { name: /Manage cookie preferences/i }));
    expect(main).toHaveAttribute("inert");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(main).not.toHaveAttribute("inert");
  });

  it("lets visitors switch between Before & After comparisons for services with photos on Home", () => {
    const beforeAfterServices = getBeforeAfterServices();
    const total = String(beforeAfterServices.length).padStart(2, "0");
    renderRoute("/");
    const tablist = screen.getByRole("tablist", { name: /Select service before and after/i });
    const tabs = within(tablist).getAllByRole("tab");
    expect(tabs).toHaveLength(beforeAfterServices.length);
    expect(within(tablist).queryByRole("tab", { name: /Upholstery/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: /Comparison presets/i })).not.toBeInTheDocument();

    expect(screen.getByText(`01/${total}`)).toBeInTheDocument();
    fireEvent.click(within(tablist).getByRole("tab", { name: /Deep/i }));
    expect(screen.getByText(`02/${total}`)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View service/i })).toHaveAttribute(
      "href",
      "/services/deep-cleaning",
    );
  });

  it("filters Our Work gallery via the compact ServicePillBar", () => {
    renderRoute("/our-work");
    const main = within(screen.getByRole("main"));
    const tablist = main.getByRole("tablist", { name: /Filter gallery by service/i });
    expect(within(tablist).getAllByRole("tab")).toHaveLength(services.length + 1);
    fireEvent.click(within(tablist).getByRole("tab", { name: /Deep/i }));
    expect(main.getByRole("heading", { level: 3, name: /Deep Cleaning/i })).toBeInTheDocument();
    expect(
      main.queryByRole("heading", { level: 3, name: /Commercial Cleaning/i }),
    ).not.toBeInTheDocument();
  });

  it("renders a focusable error summary with field links on multi-field EstimateForm errors", () => {
    renderRoute("/contact");
    fireEvent.submit(screen.getByRole("form", { name: /Request your free estimate/i }));
    const summary = screen.getByRole("alert");
    expect(summary).toHaveAttribute("tabindex", "-1");
    expect(summary).toHaveTextContent(/Please fix/i);
    expect(screen.getByRole("link", { name: /Full Name/i })).toHaveAttribute("href", "#fullName");
    expect(screen.getByRole("link", { name: /Service Needed/i })).toHaveAttribute(
      "href",
      "#service",
    );
    const marketingCheckbox = screen.getByRole("checkbox", {
      name: /exclusive offers, promotions and cleaning tips/i,
    });
    expect(marketingCheckbox).not.toBeChecked();
    const photoConsentCheckbox = screen.getByRole("checkbox", {
      name: /before-and-after photographs of the areas cleaned for promotional purposes/i,
    });
    expect(photoConsentCheckbox).not.toBeChecked();
  });

  it("renders Footer with Company, Services, Customer Information, and Contact details", () => {
    const { container } = renderRoute("/");
    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
    const scope = within(footer!);
    expect(scope.getByRole("heading", { name: /^Customer Information$/i })).toBeInTheDocument();
    expect(scope.getByRole("link", { name: /Cancellation Policy/i })).toHaveAttribute(
      "href",
      "/terms#cancellation-rescheduling",
    );
    expect(scope.getAllByRole("button", { name: /Cookie Preferences/i }).length).toBeGreaterThan(0);
    expect(
      scope.getByRole("link", { name: /Majestic\.cleaning\.nadia@gmail\.com/i }),
    ).toBeVisible();
    expect(
      scope.getByRole("link", { name: /Follow Majestic Cleaning Services on Facebook/i }),
    ).toHaveAttribute("href", socialLinks.facebookUrl);
    expect(
      scope.getByRole("link", { name: /Follow Majestic Cleaning Services on Instagram/i }),
    ).toHaveAttribute("href", socialLinks.instagramUrl);
    expect(
      scope.getByRole("link", { name: /View Majestic Cleaning Services on Google Reviews/i }),
    ).toHaveAttribute("href", socialLinks.googleBusinessUrl);
  });

  it("renders verified Google reviews, clickable Google badges, review CTA, and social links", () => {
    renderRoute("/reviews");
    const main = within(screen.getByRole("main"));
    expect(main.getByText("5.0")).toBeInTheDocument();
    expect(main.getByText(/Based on 4 verified Google reviews/i)).toBeInTheDocument();
    expect(main.getByText("Jorge Ramirez")).toBeInTheDocument();
    expect(main.getByText("Cintia McMullen")).toBeInTheDocument();
    expect(main.getByText("Ana Beatriz Da Silva")).toBeInTheDocument();

    expect(main.getByRole("link", { name: /Leave a Google Review/i })).toHaveAttribute(
      "href",
      socialLinks.googleReviewUrl,
    );
    expect(main.getByRole("link", { name: /Read All on Google/i })).toHaveAttribute(
      "href",
      socialLinks.googleBusinessUrl,
    );
    expect(
      main.getByRole("link", { name: /View Jorge Ramirez's review on Google/i }),
    ).toHaveAttribute("href", socialLinks.googleBusinessUrl);
    expect(
      main.getByRole("link", { name: /Follow Majestic Cleaning Services on Facebook/i }),
    ).toHaveAttribute("href", socialLinks.facebookUrl);
    expect(
      main.getByRole("link", { name: /Follow Majestic Cleaning Services on Instagram/i }),
    ).toHaveAttribute("href", socialLinks.instagramUrl);

    const readMoreBtn = main.getByRole("button", { name: /Read more/i });
    expect(readMoreBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(readMoreBtn);
    expect(main.getByRole("button", { name: /Show less/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("saves essential-only consent without enabling analytics", () => {
    saveConsent({ analytics: false, marketing: false });
    track("estimate_request", { service: "Carpet Cleaning" });
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(0);
  });

  it("hides floating SMS controls at top and reveals them on scroll", () => {
    Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
    const { container } = renderRoute("/");
    const mobileBar = container.querySelector(".fixed.inset-x-0.bottom-0");
    const desktopFloating = container.querySelector(
      'a[aria-label="Text Us — Free Estimate"].fixed',
    );
    expect(mobileBar).toHaveAttribute("aria-hidden", "true");
    expect(desktopFloating).toHaveAttribute("aria-hidden", "true");
    expect(desktopFloating).toHaveAttribute("tabindex", "-1");

    Object.defineProperty(window, "scrollY", { value: 250, writable: true, configurable: true });
    fireEvent.scroll(window);
    expect(mobileBar).toHaveAttribute("aria-hidden", "false");
    expect(desktopFloating).toHaveAttribute("aria-hidden", "false");
    expect(desktopFloating).toHaveAttribute("tabindex", "0");

    Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
    fireEvent.scroll(window);
    expect(mobileBar).toHaveAttribute("aria-hidden", "true");
    expect(desktopFloating).toHaveAttribute("aria-hidden", "true");
    expect(desktopFloating).toHaveAttribute("tabindex", "-1");
  });

  it("starts FAQ accordion closed and closes previous answer when opening another", () => {
    renderRoute("/faq");
    const firstBtn = screen.getByRole("button", { name: /Can you remove all stains/i });
    const secondBtn = screen.getByRole("button", {
      name: /How long does carpet and upholstery cleaning take to dry/i,
    });
    expect(firstBtn).toHaveAttribute("aria-expanded", "false");
    expect(secondBtn).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(firstBtn);
    expect(firstBtn).toHaveAttribute("aria-expanded", "true");
    expect(secondBtn).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondBtn);
    expect(firstBtn).toHaveAttribute("aria-expanded", "false");
    expect(secondBtn).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(secondBtn);
    expect(secondBtn).toHaveAttribute("aria-expanded", "false");
  });

  it("renders Credibility and Why Choose cards without misleading toggle buttons", () => {
    renderRoute("/");
    expect(screen.getByText(/6 Years of Professional Cleaning Experience/i)).toBeInTheDocument();
    expect(screen.getByText(/Six years of experience/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /6 Years of Professional Cleaning Experience/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Six years of experience/i }),
    ).not.toBeInTheDocument();
  });

  it("validates HEIF and empty MIME type photo files by extension and uses local date", () => {
    expect(isAllowedPhotoFile({ type: "image/heif", name: "photo.heif" })).toBe(true);
    expect(isAllowedPhotoFile({ type: "", name: "IMG_1024.HEIC" })).toBe(true);
    expect(isAllowedPhotoFile({ type: "application/octet-stream", name: "carpet.jpg" })).toBe(true);
    expect(isAllowedPhotoFile({ type: "application/pdf", name: "invoice.pdf" })).toBe(false);
    expect(isAllowedPhotoFile({ type: "", name: "script.exe" })).toBe(false);

    const lateEvening = new Date(2026, 11, 1, 23, 30, 0);
    expect(getLocalTodayIso(lateEvening)).toBe("2026-12-01");
  });

  it("keeps existing photo preview URLs alive when adding another photo and revokes only removed ones", async () => {
    let seq = 0;
    const origCreate = URL.createObjectURL;
    const origRevoke = URL.revokeObjectURL;
    const createMock = vi.fn(() => `blob:mock-${++seq}`);
    const revokeMock = vi.fn();
    Object.defineProperty(URL, "createObjectURL", { value: createMock, configurable: true });
    Object.defineProperty(URL, "revokeObjectURL", { value: revokeMock, configurable: true });

    try {
      const { container, unmount } = renderRoute("/contact");
      const input = container.querySelector('input[type="file"]') as HTMLInputElement;

      const file1 = new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0])], "one.jpg", {
        type: "image/jpeg",
      });
      fireEvent.change(input, { target: { files: [file1] } });
      await waitFor(() => {
        expect(screen.getByAltText("Selected photo 1")).toHaveAttribute("src", "blob:mock-1");
      });
      expect(revokeMock).not.toHaveBeenCalled();

      const file2 = new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0])], "two.heic", {
        type: "",
      });
      fireEvent.change(input, { target: { files: [file2] } });
      await waitFor(() => {
        expect(screen.getByAltText("Selected photo 2")).toHaveAttribute("src", "blob:mock-2");
      });
      expect(revokeMock).not.toHaveBeenCalled();

      fireEvent.click(screen.getByRole("button", { name: "Remove photo 1" }));
      expect(revokeMock).toHaveBeenCalledTimes(1);
      expect(revokeMock).toHaveBeenCalledWith("blob:mock-1");
      expect(screen.getByAltText("Selected photo 1")).toHaveAttribute("src", "blob:mock-2");

      unmount();
      expect(revokeMock).toHaveBeenCalledWith("blob:mock-2");
    } finally {
      Object.defineProperty(URL, "createObjectURL", { value: origCreate, configurable: true });
      Object.defineProperty(URL, "revokeObjectURL", { value: origRevoke, configurable: true });
    }
  });

  it("scrolls confirmation card into view and focuses it after EstimateForm submission", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
    });
    const scrollIntoViewMock = vi.fn();
    const origFetch = globalThis.fetch;
    const origScrollIntoView = HTMLElement.prototype.scrollIntoView;
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    HTMLElement.prototype.scrollIntoView = scrollIntoViewMock;

    try {
      renderRoute("/contact");
      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Jane Doe" } });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), {
        target: { value: "4045551234" },
      });
      fireEvent.change(screen.getByLabelText(/ZIP Code/i), { target: { value: "30303" } });
      fireEvent.click(screen.getByLabelText(/Carpet Cleaning/i));
      fireEvent.submit(screen.getByRole("form", { name: /Request your free estimate/i }));

      const status = await screen.findByRole("status");
      expect(status).toHaveTextContent(/Thank you for your request/i);
      expect(status).toHaveFocus();
      expect(scrollIntoViewMock).toHaveBeenCalledTimes(1);

      // First submission allows sending a second request
      fireEvent.click(screen.getByRole("button", { name: /Send another request/i }));
      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Jane Doe" } });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), {
        target: { value: "4045551234" },
      });
      fireEvent.change(screen.getByLabelText(/ZIP Code/i), { target: { value: "30303" } });
      fireEvent.click(screen.getByLabelText(/Carpet Cleaning/i));
      fireEvent.submit(screen.getByRole("form", { name: /Request your free estimate/i }));

      await screen.findByRole("status");
      // After 2 recent submissions, "Send another request" is hidden to prevent spam
      expect(
        screen.queryByRole("button", { name: /Send another request/i }),
      ).not.toBeInTheDocument();
      expect(
        screen.getByText(/Please text us directly for the fastest reply/i),
      ).toBeInTheDocument();
    } finally {
      globalThis.fetch = origFetch;
      HTMLElement.prototype.scrollIntoView = origScrollIntoView;
    }
  });

  it("renders EstimateForm before direct text and tip notes on Contact page", () => {
    renderRoute("/contact");
    const form = screen.getByRole("form", { name: /Request your free estimate/i });
    const aside = screen.getByRole("complementary", { name: /Direct text and estimate notes/i });
    expect(Boolean(form.compareDocumentPosition(aside) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(
      true,
    );
    expect(within(aside).getByText(/Helpful tip/i)).toBeInTheDocument();
    expect(within(aside).getByText(/Same-Day Availability/i)).toBeInTheDocument();
  });

  it("supports keyboard ArrowRight navigation in ServicePillBar", () => {
    const total = String(getBeforeAfterServices().length).padStart(2, "0");
    renderRoute("/");
    const tablist = screen.getByRole("tablist", { name: /Select service before and after/i });
    const firstTab = within(tablist).getByRole("tab", { name: /Carpet/i });
    fireEvent.keyDown(firstTab, { key: "ArrowRight" });
    expect(screen.getByText(`02/${total}`)).toBeInTheDocument();
  });

  it("renders regional service areas across 5 regions on Areas We Serve and flagship summary on Home", () => {
    renderRoute("/");
    expect(screen.getByRole("link", { name: /All 36 service areas/i })).toHaveAttribute(
      "href",
      "/areas-we-serve",
    );
    expect(screen.getByText(/\+30 surrounding cities/i)).toBeInTheDocument();

    const { container: areasContainer } = renderRoute("/areas-we-serve");
    expect(areasContainer.textContent).toContain("North Atlanta");
    expect(areasContainer.textContent).toContain("Northwest Atlanta");
    expect(areasContainer.textContent).toContain("Northeast Atlanta");
    expect(areasContainer.textContent).toContain("Central & East Atlanta");
    expect(areasContainer.textContent).toContain("South & West Atlanta");
    expect(areasContainer.textContent).toContain("Alpharetta");
    expect(areasContainer.textContent).toContain("Peachtree City");
    expect(areasContainer.textContent).toContain("30 driving miles");
  });
});

describe("/api/estimate serverless handler", () => {
  it("escapes HTML and validates fields", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );

    const bad = validateEstimateFields({
      fullName: "A",
      phone: "123",
      zip: "abc",
      service: "Invalid Service",
      preferredDate: "2026-12-01",
    });
    expect(bad.ok).toBe(false);

    const bot = validateEstimateFields({
      fullName: "Jane Doe",
      phone: "4045551234",
      zip: "30303",
      service: "Carpet Cleaning",
      preferredDate: "2026-12-10",
      website: "https://spam.example",
    });
    expect(bot.ok).toBe(false);

    const good = validateEstimateFields({
      fullName: "Jane Doe",
      phone: "(404) 555-1234",
      email: "jane@example.com",
      zip: "30303",
      service: ["Carpet Cleaning", "Other / Multiple Services"],
      rooms: "3 rooms",
      preferredDate: "",
      details: "Living room stain",
      marketingConsent: "true",
      photoConsent: "false",
    });
    expect(good.ok).toBe(true);
    if (good.ok) {
      expect(good.data["service"]).toBe("Carpet Cleaning, Other / Multiple Services");
      expect(good.data["preferredDate"]).toBe("");
      expect(good.data["marketingConsent"]).toBe(true);
      expect(good.data["photoConsent"]).toBe(false);
    }
  });

  it("validates image magic bytes and infers MIME when browser sends empty or generic type", () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const heic = Buffer.from([0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63]);
    const mp4 = Buffer.from([0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]);
    const fake = Buffer.from("not-an-image-at-all");

    expect(isAllowedImageSignature(jpeg, "image/jpeg")).toBe(true);
    expect(isAllowedImageSignature(png, "image/png")).toBe(true);
    expect(isAllowedImageSignature(fake, "image/jpeg")).toBe(false);

    expect(detectImageMimeType(jpeg)).toBe("image/jpeg");
    expect(detectImageMimeType(png)).toBe("image/png");
    expect(detectImageMimeType(heic)).toBe("image/heic");
    expect(detectImageMimeType(mp4)).toBeNull();
    expect(detectImageMimeType(fake)).toBeNull();
  });

  it("processes valid multipart submission and calls Resend mailer", async () => {
    process.env["RESEND_API_KEY"] = "re_test_key";
    process.env["ESTIMATE_TO_EMAIL"] = "info@majesticcleaningatl.com";
    process.env["ESTIMATE_FROM_EMAIL"] = "estimates@majesticcleaningatl.com";

    const sendEmail = vi.fn().mockResolvedValue({ data: { id: "email_123" }, error: null });
    const handler = createEstimateHandler({ sendEmail });

    const boundary = "----MajesticTestBoundary";
    const body = [
      `--${boundary}`,
      'Content-Disposition: form-data; name="fullName"',
      "",
      "Jane Doe",
      `--${boundary}`,
      'Content-Disposition: form-data; name="phone"',
      "",
      "4045551234",
      `--${boundary}`,
      'Content-Disposition: form-data; name="zip"',
      "",
      "30303",
      `--${boundary}`,
      'Content-Disposition: form-data; name="service"',
      "",
      "Carpet Cleaning",
      `--${boundary}`,
      'Content-Disposition: form-data; name="rooms"',
      "",
      "3 rooms",
      `--${boundary}`,
      'Content-Disposition: form-data; name="preferredDate"',
      "",
      "2026-12-15",
      `--${boundary}--`,
      "",
    ].join("\r\n");

    const req = Readable.from([Buffer.from(body)]) as Readable & {
      method: string;
      headers: Record<string, string>;
      socket: { remoteAddress: string };
    };
    req.method = "POST";
    req.headers = { "content-type": `multipart/form-data; boundary=${boundary}` };
    req.socket = { remoteAddress: "127.0.0.1" };

    let statusCode = 0;
    let jsonBody: unknown = null;
    const res = {
      setHeader: vi.fn(),
      status(code: number) {
        statusCode = code;
        return res;
      },
      json(payload: unknown) {
        jsonBody = payload;
        return res;
      },
    };

    await handler(req, res);
    expect(statusCode).toBe(200);
    expect(jsonBody).toEqual({ ok: true });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sendEmail.mock.calls[0]?.[0]?.subject).toContain("Carpet Cleaning");
  });

  it("rate limits excessive submissions from the same IP with 429 and Retry-After", async () => {
    process.env["RESEND_API_KEY"] = "re_test_key";
    process.env["ESTIMATE_TO_EMAIL"] = "info@majesticcleaningatl.com";
    process.env["ESTIMATE_FROM_EMAIL"] = "estimates@majesticcleaningatl.com";

    const sendEmail = vi.fn().mockResolvedValue({ data: { id: "email_123" }, error: null });
    const handler = createEstimateHandler({ sendEmail });

    const makeReqRes = () => {
      const req = Readable.from([Buffer.from("")]) as Readable & {
        method: string;
        headers: Record<string, string>;
        socket: { remoteAddress: string };
      };
      req.method = "POST";
      req.headers = { "content-type": "application/json" };
      req.socket = { remoteAddress: "198.51.100.77" };
      let statusCode = 0;
      const headers: Record<string, string> = {};
      const res = {
        setHeader: vi.fn((k: string, v: string) => {
          headers[k] = v;
        }),
        status(code: number) {
          statusCode = code;
          return res;
        },
        json() {
          return res;
        },
        getStatus: () => statusCode,
        getHeaders: () => headers,
      };
      return { req, res };
    };

    for (let i = 0; i < 3; i++) {
      const { req, res } = makeReqRes();
      await handler(req, res);
      expect(res.getStatus()).toBe(400);
    }

    const blocked = makeReqRes();
    await handler(blocked.req, blocked.res);
    expect(blocked.res.getStatus()).toBe(429);
    expect(blocked.res.getHeaders()["Retry-After"]).toBeDefined();
  });
});
