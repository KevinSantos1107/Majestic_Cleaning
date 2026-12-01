import { z } from "zod";
import { services } from "@/data/services";

export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
/** Safe combined upload ceiling below Vercel's 4.5 MB serverless request limit. */
export const MAX_TOTAL_UPLOAD_BYTES = 3.8 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
export const PHOTO_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"] as const;
export const PHOTO_ACCEPT = [...PHOTO_TYPES, ".heic", ".heif"].join(",");

export function isAllowedPhotoFile(file: Pick<File, "type" | "name">): boolean {
  const mime = file.type.trim().toLowerCase();
  if (mime) {
    if (PHOTO_TYPES.includes(mime)) return true;
    if (mime !== "application/octet-stream") return false;
  }
  const lowerName = file.name.trim().toLowerCase();
  return PHOTO_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
}

export function getLocalTodayIso(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const OTHER_SERVICE_OPTION = "Other / Multiple Services";
export const ESTIMATE_SERVICE_OPTIONS: readonly string[] = [
  ...services.map((s) => s.name),
  OTHER_SERVICE_OPTION,
];

export function normalizeSelectedServices(value: unknown): string[] {
  const list = Array.isArray(value)
    ? value.map((v) => String(v).trim())
    : typeof value === "string"
      ? value.split(",").map((v) => v.trim())
      : [];
  return Array.from(new Set(list.filter(Boolean)));
}

export const estimateSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email").max(255)]),
  zip: z
    .string()
    .trim()
    .regex(/^\d{5}(-\d{4})?$/, "Please enter a valid ZIP code"),
  service: z
    .union([z.string(), z.array(z.string())])
    .transform((v) => normalizeSelectedServices(v))
    .refine(
      (arr) => arr.length > 0 && arr.every((s) => ESTIMATE_SERVICE_OPTIONS.includes(s)),
      "Please select at least one service",
    ),
  rooms: z.string().trim().max(50),
  preferredDate: z.union([
    z.literal(""),
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date"),
  ]),
  details: z.string().trim().max(2000),
  marketingConsent: z.boolean().optional().default(false),
  photoConsent: z.boolean().optional().default(false),
});

export type EstimateInput = z.infer<typeof estimateSchema>;
