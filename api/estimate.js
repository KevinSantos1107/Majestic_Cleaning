import Busboy from "busboy";
import { Resend } from "resend";

export const config = {
  api: {
    bodyParser: false,
  },
};

export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
export const ALLOWED_SERVICES = new Set([
  "Carpet Cleaning",
  "Upholstery Cleaning",
  "Regular House Cleaning",
  "Deep Cleaning",
  "Move-In / Move-Out Cleaning",
  "Post-Construction Cleaning",
  "Commercial Cleaning",
  "Other / Multiple Services",
]);

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

const RATE_SHORT_WINDOW_MS = 2 * 60_000;
const RATE_SHORT_MAX_REQUESTS = 3;
const RATE_LONG_WINDOW_MS = 60 * 60_000;
const RATE_LONG_MAX_REQUESTS = 5;
const rateBuckets = new Map();

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function sanitizeText(value, maxLen = 500) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

const HEIC_BRANDS = new Set([
  "heic",
  "heix",
  "hevc",
  "hevx",
  "mif1",
  "msf1",
  "heif",
  "heis",
  "hevm",
  "hevs",
]);

export function detectImageMimeType(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return "image/png";
  }
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  if (buffer.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buffer.subarray(8, 12).toString("ascii").toLowerCase();
    if (HEIC_BRANDS.has(brand) || brand === "0000") {
      return "image/heic";
    }
  }
  return null;
}

export function isAllowedImageSignature(buffer, mimeType) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return false;
  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  }
  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mimeType === "image/heic" || mimeType === "image/heif") {
    return buffer.subarray(4, 8).toString("ascii") === "ftyp";
  }
  return false;
}

export function normalizeSelectedServices(value) {
  const list = Array.isArray(value)
    ? value.map((v) => sanitizeText(v, 80))
    : typeof value === "string"
      ? value.split(",").map((v) => sanitizeText(v, 80))
      : [];
  return Array.from(new Set(list.filter(Boolean)));
}

export function validateEstimateFields(raw) {
  const fullName = sanitizeText(raw.fullName, 100);
  const phone = sanitizeText(raw.phone, 25);
  const email = sanitizeText(raw.email, 255);
  const zip = sanitizeText(raw.zip, 10);
  const selectedServices = normalizeSelectedServices(raw.service);
  const service = selectedServices.join(", ");
  const rooms = sanitizeText(raw.rooms, 50);
  const preferredDate = sanitizeText(raw.preferredDate, 20);
  const details = sanitizeText(raw.details, 2000);
  const marketingConsentRaw = sanitizeText(raw.marketingConsent, 10).toLowerCase();
  const marketingConsent =
    raw.marketingConsent === true ||
    marketingConsentRaw === "true" ||
    marketingConsentRaw === "yes" ||
    marketingConsentRaw === "on";
  const photoConsentRaw = sanitizeText(raw.photoConsent, 10).toLowerCase();
  const photoConsent =
    raw.photoConsent === true ||
    photoConsentRaw === "true" ||
    photoConsentRaw === "yes" ||
    photoConsentRaw === "on";
  const honeypot = sanitizeText(raw.website, 100);

  if (honeypot) {
    return { ok: false, status: 400, error: "Submission rejected." };
  }
  if (fullName.length < 2) {
    return { ok: false, status: 400, error: "Please enter your full name." };
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return { ok: false, status: 400, error: "Please enter a valid phone number." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email address." };
  }
  if (!/^\d{5}(-\d{4})?$/.test(zip)) {
    return { ok: false, status: 400, error: "Please enter a valid ZIP code." };
  }
  if (
    selectedServices.length === 0 ||
    !selectedServices.every((item) => ALLOWED_SERVICES.has(item))
  ) {
    return { ok: false, status: 400, error: "Please select at least one valid cleaning service." };
  }
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return { ok: false, status: 400, error: "Please choose a valid preferred service date." };
  }

  return {
    ok: true,
    data: {
      fullName,
      phone,
      email,
      zip,
      service,
      rooms,
      preferredDate,
      details,
      marketingConsent,
      photoConsent,
    },
  };
}

function checkRateLimit(ip) {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets) {
      if (now - bucket.longStart > RATE_LONG_WINDOW_MS) {
        rateBuckets.delete(key);
      }
    }
  }
  let entry = rateBuckets.get(ip);
  if (!entry) {
    entry = { shortStart: now, shortCount: 0, longStart: now, longCount: 0 };
    rateBuckets.set(ip, entry);
  }
  if (now - entry.shortStart > RATE_SHORT_WINDOW_MS) {
    entry.shortStart = now;
    entry.shortCount = 0;
  }
  if (now - entry.longStart > RATE_LONG_WINDOW_MS) {
    entry.longStart = now;
    entry.longCount = 0;
  }
  entry.shortCount += 1;
  entry.longCount += 1;

  if (entry.shortCount > RATE_SHORT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_SHORT_WINDOW_MS - (now - entry.shortStart)) / 1000),
    );
    return { allowed: false, retryAfterSec };
  }
  if (entry.longCount > RATE_LONG_MAX_REQUESTS) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LONG_WINDOW_MS - (now - entry.longStart)) / 1000),
    );
    return { allowed: false, retryAfterSec };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function parseMultipartRequest(req) {
  return new Promise((resolve, reject) => {
    const fields = {};
    const files = [];
    let fileLimitHit = false;
    let sizeLimitHit = false;

    const busboy = Busboy({
      headers: req.headers,
      limits: {
        fields: 20,
        fieldSize: 16 * 1024,
        files: MAX_PHOTOS,
        fileSize: MAX_PHOTO_BYTES,
      },
    });

    busboy.on("field", (name, val) => {
      if (Object.prototype.hasOwnProperty.call(fields, name)) {
        fields[name] = Array.isArray(fields[name]) ? [...fields[name], val] : [fields[name], val];
      } else {
        fields[name] = val;
      }
    });

    busboy.on("file", (fieldname, file, info) => {
      if (fieldname !== "photos") {
        file.resume();
        return;
      }
      const { filename, mimeType } = info;
      const chunks = [];
      let total = 0;
      let truncated = false;

      file.on("limit", () => {
        truncated = true;
        sizeLimitHit = true;
      });

      file.on("data", (chunk) => {
        total += chunk.length;
        if (!truncated && total <= MAX_PHOTO_BYTES) {
          chunks.push(chunk);
        }
      });

      file.on("end", () => {
        if (truncated || total === 0) return;
        files.push({
          filename:
            sanitizeText(filename || "photo.jpg", 120).replace(/[^a-zA-Z0-9._-]/g, "_") ||
            "photo.jpg",
          mimeType: String(mimeType || "").toLowerCase(),
          buffer: Buffer.concat(chunks),
        });
      });
    });

    busboy.on("filesLimit", () => {
      fileLimitHit = true;
    });

    busboy.on("error", (err) => reject(err));
    busboy.on("finish", () => {
      if (fileLimitHit) {
        reject(
          Object.assign(new Error(`You can attach up to ${MAX_PHOTOS} photos.`), {
            statusCode: 400,
          }),
        );
        return;
      }
      if (sizeLimitHit) {
        reject(
          Object.assign(new Error("Each photo must be 10 MB or smaller."), { statusCode: 400 }),
        );
        return;
      }
      resolve({ fields, files });
    });

    req.pipe(busboy);
  });
}

export function buildEstimateEmailHtml(data, attachmentCount) {
  const rows = [
    ["Full Name", data.fullName],
    ["Phone", data.phone],
    ["Email", data.email || "Not provided"],
    ["ZIP Code", data.zip],
    ["Service Needed", data.service],
    ...(data.rooms ? [["Number of Rooms or Areas", data.rooms]] : []),
    ["Preferred Service Date", data.preferredDate || "Not specified"],
    ["Additional Information", data.details || "None provided"],
    ["Email Marketing Consent", data.marketingConsent ? "Yes (opted in)" : "No"],
    ["Photo & Marketing Consent", data.photoConsent ? "Yes (authorized)" : "No"],
    ["Attached Photos", String(attachmentCount)],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e7e7e5;font-weight:600;color:#101D35;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e7e7e5;color:#333B46;white-space:pre-wrap;">${escapeHtml(val)}</td>
        </tr>`,
    )
    .join("");

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e7e7e5;border-radius:8px;overflow:hidden;background:#ffffff;">
      <div style="background:#101D35;padding:24px 28px;color:#ffffff;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D8BF8F;">Majestic Cleaning Services</p>
        <h1 style="margin:8px 0 0;font-size:22px;font-family:Georgia,serif;">New Free Estimate Request</h1>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `;
}

export function createEstimateHandler({ sendEmail } = {}) {
  return async function handler(req, res) {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return res.status(405).json({ ok: false, error: "Method not allowed." });
    }

    const ip =
      String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
        .split(",")[0]
        .trim() || "unknown";
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      res.setHeader("Retry-After", String(rate.retryAfterSec));
      return res.status(429).json({
        ok: false,
        error: "Too many estimate requests. Please wait a couple of minutes or text us directly.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ESTIMATE_TO_EMAIL;
    const fromEmail = process.env.ESTIMATE_FROM_EMAIL;
    if (!apiKey || !toEmail || !fromEmail) {
      return res.status(503).json({
        ok: false,
        error:
          "Estimate email service is not configured yet. Please text +1 754-801-3638 for a free estimate.",
      });
    }

    let parsedBody;
    try {
      const contentType = String(req.headers["content-type"] || "");
      if (contentType.includes("multipart/form-data")) {
        parsedBody = await parseMultipartRequest(req);
      } else {
        return res
          .status(400)
          .json({ ok: false, error: "Invalid form encoding. Expected multipart/form-data." });
      }
    } catch (err) {
      const status = err?.statusCode || 400;
      return res
        .status(status)
        .json({ ok: false, error: err?.message || "Invalid form submission." });
    }

    const validation = validateEstimateFields(parsedBody.fields);
    if (!validation.ok) {
      return res.status(validation.status).json({ ok: false, error: validation.error });
    }

    const attachments = [];
    for (const file of parsedBody.files) {
      const effectiveMime =
        !file.mimeType || file.mimeType === "application/octet-stream"
          ? detectImageMimeType(file.buffer)
          : file.mimeType;

      if (
        !effectiveMime ||
        !ALLOWED_MIME_TYPES.has(effectiveMime) ||
        !isAllowedImageSignature(file.buffer, effectiveMime)
      ) {
        return res
          .status(400)
          .json({ ok: false, error: "Only valid JPG, PNG, WEBP, or HEIC images are allowed." });
      }
      attachments.push({
        filename: file.filename,
        content: file.buffer,
      });
    }

    const data = validation.data;
    const mailer =
      sendEmail ??
      (async (payload) => {
        const resend = new Resend(apiKey);
        return resend.emails.send(payload);
      });

    try {
      const result = await mailer({
        from: fromEmail,
        to: [toEmail],
        replyTo: data.email || undefined,
        subject: `New Estimate Request: ${data.service} — ${data.fullName} (${data.zip})`,
        html: buildEstimateEmailHtml(data, attachments.length),
        text: [
          "New Free Estimate Request — Majestic Cleaning Services",
          `Full Name: ${data.fullName}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email || "Not provided"}`,
          `ZIP Code: ${data.zip}`,
          `Service Needed: ${data.service}`,
          ...(data.rooms ? [`Number of Rooms or Areas: ${data.rooms}`] : []),
          `Preferred Service Date: ${data.preferredDate || "Not specified"}`,
          `Additional Information: ${data.details || "None provided"}`,
          `Email Marketing Consent: ${data.marketingConsent ? "Yes (opted in)" : "No"}`,
          `Photo & Marketing Consent: ${data.photoConsent ? "Yes (authorized)" : "No"}`,
          `Attached Photos: ${attachments.length}`,
        ].join("\n"),
        attachments: attachments.length > 0 ? attachments : undefined,
      });

      if (result?.error) {
        console.error("Resend error:", result.error);
        return res.status(502).json({
          ok: false,
          error:
            "We couldn't send your request right now. Please try again or text +1 754-801-3638.",
        });
      }

      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error("Estimate send failed:", err);
      return res.status(500).json({
        ok: false,
        error: "We couldn't send your request right now. Please try again or text +1 754-801-3638.",
      });
    }
  };
}

export default createEstimateHandler();
