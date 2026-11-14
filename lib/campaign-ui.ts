// Shared labels/helpers for the campaign pages.
// (No Tailwind classes in this file on purpose - styles live in components.)

export type CampaignStatusApi =
  | "DRAFT"
  | "SCHEDULED"
  | "QUEUING"
  | "RUNNING"
  | "PAUSED"
  | "COMPLETED"
  | "CANCELLED"
  | "FAILED";

export type RecipientStatusApi =
  | "QUEUED"
  | "PROCESSING"
  | "SENT"
  | "FAILED"
  | "SKIPPED";

export type ApiCampaign = {
  id: number;
  campaignName: string;
  objective: string;
  audienceSegment: string | null;
  scheduleType: "IMMEDIATE" | "SCHEDULED";
  scheduledAt: string | null;
  status: CampaignStatusApi;
  templateId: number;
  templateParams: unknown;
  totalRecipients: number;
  queuedCount: number;
  sentCount: number;
  failedCount: number;
  skippedCount: number;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  template?: { id: number; name: string; language: string; status: string };
  createdBy?: { id: number; name: string; email: string };
};

export const SEGMENTS = [
  { label: "Personal Loan", value: "PERSONAL_LOAN" },
  { label: "Home Loan", value: "HOME_LOAN" },
  { label: "Business Loan", value: "BUSINESS_LOAN" },
  { label: "Loan Against Property", value: "LOAN_AGAINST_PROPERTY" },
  { label: "Car Loan", value: "CAR_LOAN" },
  { label: "Education Loan", value: "EDUCATION_LOAN" },
  { label: "Other", value: "OTHER" },
];

export function segmentLabel(value: string | null | undefined) {
  if (!value) return "All eligible contacts";
  return SEGMENTS.find((s) => s.value === value)?.label ?? value;
}

export const OBJECTIVE_LABELS: Record<string, string> = {
  LEAD_GENERATION: "Lead generation",
  PRODUCT_AWARENESS: "Product awareness",
  FOLLOW_UP: "Lead follow-up",
  CUSTOMER_ENGAGEMENT: "Customer engagement",
};

export const STATUS_LABELS: Record<CampaignStatusApi, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Scheduled",
  QUEUING: "Starting",
  RUNNING: "Sending",
  PAUSED: "Paused",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  FAILED: "Failed",
};

export const RECIPIENT_LABELS: Record<RecipientStatusApi, string> = {
  QUEUED: "Queued",
  PROCESSING: "Sending",
  SENT: "Sent",
  FAILED: "Failed",
  SKIPPED: "Skipped",
};

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function campaignDate(c: ApiCampaign) {
  switch (c.status) {
    case "SCHEDULED":
      return c.scheduledAt ? formatDateTime(c.scheduledAt) : "Scheduled";
    case "DRAFT":
      return c.scheduleType === "SCHEDULED" && c.scheduledAt
        ? `Planned ${formatDateTime(c.scheduledAt)}`
        : "Not scheduled";
    case "COMPLETED":
    case "CANCELLED":
    case "FAILED":
      return formatDateTime(c.completedAt ?? c.startedAt ?? c.createdAt);
    default:
      return formatDateTime(c.startedAt ?? c.createdAt);
  }
}

/** {{1}}, {{2}} ... used in the template body, in numeric order. */
export function getBodyVariables(bodyText: string): string[] {
  const keys = Array.from(
    new Set(
      (bodyText.match(/\{\{\s*(\w+)\s*\}\}/g) ?? []).map((m) =>
        m.replace(/[{}\s]/g, ""),
      ),
    ),
  );
  return keys.sort((a, b) => Number(a) - Number(b));
}

/** Fills {{1}}, {{2}} with the campaign values ({{name}} becomes a sample name). */
export function renderTemplate(
  text: string,
  params: string[],
  sampleName = "Customer",
) {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
    const value = params[Number(key) - 1];
    return value ? value.replaceAll("{{name}}", sampleName) : match;
  });
}

const ERROR_HINTS: Record<string, string> = {
  "131030":
    "This number is not in your allowed recipient list (test numbers only).",
  "131026": "The number is not on WhatsApp or could not receive the message.",
  "131049":
    "Meta limited this marketing message to protect the user experience. Try again later.",
  "130429": "Rate limit reached. Retry the failed messages later.",
  "131048": "Meta spam rate limit reached. Slow down and retry later.",
  "131056": "Too many messages to this number in a short time. Retry later.",
  "132000": "The number of variables does not match the template.",
  "132001": "The template was not found or is not approved in this language.",
  "132012": "A variable value has the wrong format.",
  "190":
    "The Meta access token is invalid or expired. Update META_ACCESS_TOKEN.",
  CONFIG: "A WhatsApp environment variable is missing on the server.",
  NETWORK: "The server could not reach WhatsApp. Retry later.",
};

export function explainError(code: string | null | undefined) {
  if (!code) return null;
  return ERROR_HINTS[code] ?? null;
}

/** Why a template can't be used for campaigns yet (null = it can). */
export function templateUnsupportedReason(template: {
  category: string;
  headerType: string | null;
  headerText: string | null;
  bodyText: string;
  components: unknown;
}): string | null {
  if (template.category === "AUTHENTICATION") {
    return "Authentication templates are not supported";
  }

  if (template.headerType && template.headerType !== "TEXT") {
    return `${template.headerType.toLowerCase()} header is not supported yet`;
  }

  if (template.headerText && /\{\{/.test(template.headerText)) {
    return "Variables in the header are not supported yet";
  }

  const components = Array.isArray(template.components)
    ? (template.components as any[])
    : [];

  const unsupportedComponent = components.some(
    (c) =>
      c?.type === "CAROUSEL" ||
      c?.type === "LIMITED_TIME_OFFER" ||
      (c?.type === "BUTTONS" &&
        Array.isArray(c.buttons) &&
        c.buttons.some(
          (b: any) =>
            ["FLOW", "COPY_CODE", "CATALOG", "MPM", "OTP"].includes(b?.type) ||
            (b?.type === "URL" && /\{\{/.test(b?.url ?? "")),
        )),
  );

  if (unsupportedComponent) {
    return "Dynamic buttons or special components are not supported yet";
  }

  if (getBodyVariables(template.bodyText).some((v) => !/^\d+$/.test(v))) {
    return "Named variables are not supported yet";
  }

  return null;
}
