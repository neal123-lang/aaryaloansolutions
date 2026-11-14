import {
  RECIPIENT_LABELS,
  STATUS_LABELS,
  type CampaignStatusApi,
  type RecipientStatusApi,
} from "@/lib/campaign-ui";

const CAMPAIGN_STYLES: Record<
  CampaignStatusApi,
  { badge: string; dot: string; pulse?: boolean }
> = {
  DRAFT: {
    badge: "bg-slate-100 text-slate-600 ring-slate-200",
    dot: "bg-slate-400",
  },
  SCHEDULED: {
    badge: "bg-blue-50 text-blue-700 ring-blue-100",
    dot: "bg-blue-500",
  },
  QUEUING: {
    badge: "bg-violet-50 text-violet-700 ring-violet-100",
    dot: "bg-violet-500",
    pulse: true,
  },
  RUNNING: {
    badge: "bg-violet-50 text-violet-700 ring-violet-100",
    dot: "bg-violet-500",
    pulse: true,
  },
  PAUSED: {
    badge: "bg-amber-50 text-amber-700 ring-amber-100",
    dot: "bg-amber-500",
  },
  COMPLETED: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    dot: "bg-emerald-500",
  },
  CANCELLED: {
    badge: "bg-slate-100 text-slate-500 ring-slate-200",
    dot: "bg-slate-400",
  },
  FAILED: {
    badge: "bg-rose-50 text-rose-700 ring-rose-100",
    dot: "bg-rose-500",
  },
};

const RECIPIENT_STYLES: Record<
  RecipientStatusApi,
  { badge: string; dot: string; pulse?: boolean }
> = {
  QUEUED: {
    badge: "bg-slate-100 text-slate-600 ring-slate-200",
    dot: "bg-slate-400",
  },
  PROCESSING: {
    badge: "bg-violet-50 text-violet-700 ring-violet-100",
    dot: "bg-violet-500",
    pulse: true,
  },
  SENT: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    dot: "bg-emerald-500",
  },
  FAILED: {
    badge: "bg-rose-50 text-rose-700 ring-rose-100",
    dot: "bg-rose-500",
  },
  SKIPPED: {
    badge: "bg-amber-50 text-amber-700 ring-amber-100",
    dot: "bg-amber-500",
  },
};

function Pill({
  label,
  style,
}: {
  label: string;
  style: { badge: string; dot: string; pulse?: boolean };
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ring-1 ring-inset ${style.badge}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${style.dot} ${
          style.pulse ? "animate-pulse" : ""
        }`}
      />
      {label}
    </span>
  );
}

export function CampaignStatusBadge({ status }: { status: CampaignStatusApi }) {
  return (
    <Pill
      label={STATUS_LABELS[status] ?? status}
      style={CAMPAIGN_STYLES[status] ?? CAMPAIGN_STYLES.DRAFT}
    />
  );
}

export function RecipientStatusBadge({
  status,
}: {
  status: RecipientStatusApi;
}) {
  return (
    <Pill
      label={RECIPIENT_LABELS[status] ?? status}
      style={RECIPIENT_STYLES[status] ?? RECIPIENT_STYLES.QUEUED}
    />
  );
}
