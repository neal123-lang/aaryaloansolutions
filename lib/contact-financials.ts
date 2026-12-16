/**
 * Parsing/validation for the optional Salary, Loan Amount and CIBIL fields.
 * Accepts numbers or strings such as "45,000". Empty / null clears the value.
 */

type ParseResult =
  | { ok: true; value: number | null }
  | { ok: false; message: string };

function parseOptionalInt(
  raw: unknown,
  label: string,
  min: number,
  max: number,
): ParseResult {
  if (raw === null || raw === undefined) return { ok: true, value: null };

  if (typeof raw === "string") {
    const cleaned = raw.replace(/[,\s₹]/g, "");
    if (cleaned === "") return { ok: true, value: null };
    raw = Number(cleaned);
  }

  if (typeof raw !== "number" || !Number.isFinite(raw)) {
    return { ok: false, message: `${label} must be a number.` };
  }

  const value = Math.round(raw);

  if (value < min || value > max) {
    return {
      ok: false,
      message: `${label} must be between ${min.toLocaleString("en-IN")} and ${max.toLocaleString("en-IN")}.`,
    };
  }

  return { ok: true, value };
}

export const parseSalary = (raw: unknown) =>
  parseOptionalInt(raw, "Salary", 0, 2_000_000_000);

export const parseLoanAmount = (raw: unknown) =>
  parseOptionalInt(raw, "Loan amount", 0, 2_000_000_000);

export const parseCibil = (raw: unknown) =>
  parseOptionalInt(raw, "CIBIL score", 300, 900);
