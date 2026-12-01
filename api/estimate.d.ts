export function escapeHtml(str: string): string;
export function detectImageMimeType(buffer: Buffer): string | null;
export function isAllowedImageSignature(buffer: Buffer, mimeType: string): boolean;
export function validateEstimateFields(
  raw: Record<string, unknown>,
):
  | { ok: true; data: Record<string, string | boolean> }
  | { ok: false; status: number; error: string };
export function createEstimateHandler(opts?: {
  sendEmail?: (payload: Record<string, unknown>) => Promise<{ data?: unknown; error?: unknown }>;
}): (req: unknown, res: unknown) => Promise<unknown>;
