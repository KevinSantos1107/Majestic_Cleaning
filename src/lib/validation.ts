import { z } from "zod";
import { services } from "@/data/services";

export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic"];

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
  service: z.string().refine((v) => services.some((s) => s.name === v), "Please choose a service"),
  rooms: z.string().trim().max(50),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date"),
  details: z.string().trim().max(2000),
});

export type EstimateInput = z.infer<typeof estimateSchema>;

export const roomsApplies = (service: string) =>
  service === "Carpet Cleaning" || service === "Upholstery Cleaning";
