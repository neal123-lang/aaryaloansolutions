/**
 * Normalizes a phone number to digits only, with country code
 * (the format WhatsApp Cloud API expects, e.g. "919876543210").
 * Returns null if the number cannot be made valid.
 */
export function normalizePhone(
  raw: string | number | null | undefined,
  defaultCountryCode: string = process.env.DEFAULT_COUNTRY_CODE || "91",
): string | null {
  if (raw === null || raw === undefined) return null;

  let digits = String(raw).replace(/\D/g, "");
  if (!digits) return null;

  // 00919876543210 -> 919876543210
  if (digits.startsWith("00")) digits = digits.slice(2);

  // 09876543210 -> 9876543210
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);

  // 9876543210 -> 919876543210
  if (digits.length === 10) digits = defaultCountryCode + digits;

  if (digits.length < 11 || digits.length > 15) return null;

  return digits;
}
