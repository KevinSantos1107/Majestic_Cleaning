import { Readable } from "node:stream";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, beforeEach, vi } from "vitest";
import { App } from "@/App";
import { services } from "@/data/services";
import { track } from "@/lib/analytics";
import { saveConsent } from "@/lib/consent";
import {
  createEstimateHandler,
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
    (window as unknown as { dataLayer?: unknown[] }).dataLayer = [];
    window.scrollTo = vi.fn();
  });

  it("renders the Home page with H1, 7 services, SMS-only links, and no Lovable text", () => {
    const { container } = renderRoute("/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Professional Carpet, Upholstery & Home Cleaning in Atlanta/i,
    );
    expect(container.textContent).not.toMatch(/lovable/i);
    expect(container.querySelectorAll('a[href^="tel:"]').length).toBe(0);
    expect(container.querySelectorAll('a[href^="sms:"]').length).toBeGreaterThan(0);

    for (const s of services) {
      expect(screen.getAllByText(s.name).length).toBeGreaterThan(0);
    }
  });

  it("renders About Us with the official story and Privacy Policy without Lovable", () => {
    const { container: aboutContainer } = renderRoute("/about-us");
    expect(aboutContainer.textContent).toContain("A Legacy of Care, A Commitment to Excellence");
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

  it("renders all 7 service detail pages", () => {
    for (const s of services) {
      const { unmount } = renderRoute(`/services/${s.slug}`);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(s.h1);
      unmount();
    }
  });

  it("shows CookieBanner until consent is chosen and gates analytics tracking", () => {
    renderRoute("/");
    expect(screen.getByText(/Cookies & Privacy/i)).toBeInTheDocument();

    track("sms_click", { location: "hero" });
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(0);

    fireEvent.click(screen.getByRole("button", { name: /Accept All/i }));
    expect(screen.queryByText(/Cookies & Privacy/i)).not.toBeInTheDocument();

    track("sms_click", { location: "hero" });
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(1);

    // Rapid duplicate within 400ms is deduplicated
    track("sms_click", { location: "hero" });
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toHaveLength(1);
  });

  it("marks page siblings inert while CookieBanner preferences dialog is open", () => {
    const { container } = renderRoute("/");
    const main = container.querySelector("main");
    expect(main).not.toHaveAttribute("inert");

    fireEvent.click(screen.getByRole("button", { name: /Manage cookie preferences/i }));
    expect(main).toHaveAttribute("inert");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(main).not.toHaveAttribute("inert");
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

  it("supports interactive tap/click highlight on Credibility and Why Choose cards", () => {
    renderRoute("/");
    const credBtn = screen.getByRole("button", {
      name: /6 Years of Professional Cleaning Experience/i,
    });
    const whyBtn = screen.getByRole("button", { name: /Six years of experience/i });

    expect(credBtn).toHaveAttribute("aria-pressed", "false");
    expect(whyBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(credBtn);
    fireEvent.click(whyBtn);
    expect(credBtn).toHaveAttribute("aria-pressed", "true");
    expect(whyBtn).toHaveAttribute("aria-pressed", "true");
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

  it("validates image magic bytes", () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const fake = Buffer.from("not-an-image-at-all");

    expect(isAllowedImageSignature(jpeg, "image/jpeg")).toBe(true);
    expect(isAllowedImageSignature(png, "image/png")).toBe(true);
    expect(isAllowedImageSignature(fake, "image/jpeg")).toBe(false);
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
});
