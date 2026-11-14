"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Clock3,
  LoaderCircle,
  MessageCircle,
  MessageSquareText,
  Pause,
  Play,
  RotateCcw,
  Search,
  Send,
  X,
} from "lucide-react";

import { api } from "@/lib/api-client";
import {
  CampaignStatusBadge,
  RecipientStatusBadge,
} from "@/components/campaign-status-badge";
import {
  OBJECTIVE_LABELS,
  explainError,
  formatDateTime,
  formatNumber,
  formatPhone,
  renderTemplate,
  segmentLabel,
  type ApiCampaign,
  type CampaignStatusApi,
  type RecipientStatusApi,
} from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Recipient = {
  id: number;
  nameSnapshot: string;
  phoneSnapshot: string;
  status: RecipientStatusApi;
  errorCode: string | null;
  errorMessage: string | null;
  whatsappMessageId: string | null;
  attempts: number;
  queuedAt: string | null;
  sentAt: string | null;
  failedAt: string | null;
};

type ReportResponse = {
  campaign: {
    id: number;
    campaignName: string;
    status: CampaignStatusApi;
    totalRecipients: number;
    queuedCount: number;
    sentCount: number;
    failedCount: number;
    skippedCount: number;
    startedAt: string | null;
    completedAt: string | null;
    template: {
      name: string;
      language: string;
      headerText: string | null;
      bodyText: string;
      footerText: string | null;
    };
  };
  recipients: Recipient[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

type TabKey = "ALL" | "SENT" | "FAILED" | "QUEUED" | "SKIPPED";

type Notice = { type: "info" | "error"; text: string } | null;

const PAGE_SIZE = 25;

const TABS: { key: TabKey; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "SENT", label: "Sent" },
  { key: "FAILED", label: "Failed" },
  { key: "QUEUED", label: "In queue" },
  { key: "SKIPPED", label: "Skipped" },
];

function csvEscape(value: string | number | null) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function pageWindow(current: number, total: number) {
  const size = 5;
  const end = Math.min(total, Math.max(1, current - 2) + size - 1);
  const start = Math.max(1, end - size + 1);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function MetricCard({
  label,
  value,
  caption,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  caption: string;
  icon: React.ElementType;
  tone: string;
}) {
  const styles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-rose-50 text-rose-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-[28px] font-semibold tracking-[-0.05em] text-slate-950">
            {value}
          </p>
        </div>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-[13px] ${styles[tone]}`}
        >
          <Icon size={19} strokeWidth={1.8} />
        </div>
      </div>
      <p className="mt-3 text-[10px] leading-5 text-slate-400">{caption}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CampaignReportPage() {
  const params = useParams<{ id: string }>();
  const campaignId = Number(params.id);

  const [report, setReport] = useState<ReportResponse | null>(null);
  const [details, setDetails] = useState<ApiCampaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const [tab, setTab] = useState<TabKey>("ALL");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [busy, setBusy] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const requestId = useRef(0);
  const silent = useRef(false);

  const reload = () => setReloadKey((key) => key + 1);

  function showError(error: unknown) {
    setNotice({
      type: "error",
      text: error instanceof Error ? error.message : "Something went wrong.",
    });
  }

  /* ---------------------------- data loading ---------------------------- */

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (!Number.isInteger(campaignId) || campaignId <= 0) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    const id = ++requestId.current;

    async function load() {
      const quiet = silent.current;
      silent.current = false;
      if (!quiet) setLoading(true);

      try {
        const query = new URLSearchParams({
          page: String(page),
          pageSize: String(PAGE_SIZE),
        });
        if (tab !== "ALL") query.set("status", tab);
        if (debouncedSearch) query.set("search", debouncedSearch);

        const [reportRes, detailRes] = await Promise.all([
          api<ReportResponse>(
            `/api/campaigns/${campaignId}/recipients?${query}`,
          ),
          api<{ data: ApiCampaign }>(`/api/campaigns/${campaignId}`),
        ]);

        if (id !== requestId.current) return;

        setReport(reportRes);
        setDetails(detailRes.data);
      } catch (error: any) {
        if (id !== requestId.current) return;

        if (error?.status === 404) setNotFound(true);
        else showError(error);
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    }

    load();
  }, [campaignId, page, tab, debouncedSearch, reloadKey]);

  // Refresh every few seconds while messages are being sent.
  const status = report?.campaign.status;
  const isActive = status === "RUNNING" || status === "QUEUING";

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      silent.current = true;
      setReloadKey((key) => key + 1);
    }, 3000);

    return () => clearInterval(timer);
  }, [isActive]);

  /* ------------------------------- actions ------------------------------ */

  async function runAction(
    action: "launch" | "pause" | "resume" | "cancel" | "retry",
  ) {
    if (!report) return;

    if (
      action === "cancel" &&
      !window.confirm(
        "Cancel this campaign? Messages not yet sent will be skipped.",
      )
    ) {
      return;
    }

    if (
      action === "launch" &&
      !window.confirm("Start sending this campaign now?")
    ) {
      return;
    }

    setBusy(true);

    try {
      const res =
        action === "launch"
          ? await api<{ message?: string }>(
              `/api/campaigns/${campaignId}/launch`,
              {
                method: "POST",
              },
            )
          : await api<{ message?: string }>(
              `/api/campaigns/${campaignId}/action`,
              {
                method: "POST",
                json: { action },
              },
            );

      setNotice({ type: "info", text: res.message ?? "Done." });
      reload();
    } catch (error) {
      showError(error);
    } finally {
      setBusy(false);
    }
  }

  async function exportReport() {
    setExporting(true);

    try {
      const all: Recipient[] = [];
      let current = 1;
      let pages = 1;

      do {
        const query = new URLSearchParams({
          page: String(current),
          pageSize: "100",
        });
        if (tab !== "ALL") query.set("status", tab);
        if (debouncedSearch) query.set("search", debouncedSearch);

        const res = await api<ReportResponse>(
          `/api/campaigns/${campaignId}/recipients?${query}`,
        );
        all.push(...res.recipients);
        pages = res.pagination.totalPages;
        current += 1;
      } while (current <= pages && current <= 100);

      if (all.length === 0) {
        setNotice({ type: "info", text: "There are no rows to export." });
        return;
      }

      const headers = [
        "Name",
        "Phone",
        "Status",
        "Error code",
        "Error / reason",
        "Sent at",
        "Failed at",
        "WhatsApp message ID",
      ];

      const rows = all.map((r) =>
        [
          r.nameSnapshot,
          formatPhone(r.phoneSnapshot),
          r.status,
          r.errorCode,
          r.errorMessage,
          r.sentAt ? formatDateTime(r.sentAt) : "",
          r.failedAt ? formatDateTime(r.failedAt) : "",
          r.whatsappMessageId,
        ]
          .map(csvEscape)
          .join(","),
      );

      const csv = [headers.map(csvEscape).join(","), ...rows].join("\r\n");
      const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `campaign-${campaignId}-${tab.toLowerCase()}.csv`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      showError(error);
    } finally {
      setExporting(false);
    }
  }

  /* -------------------------------- render ------------------------------ */

  if (notFound) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center">
        <p className="text-lg font-semibold text-slate-900">
          Campaign not found
        </p>
        <p className="mt-2 text-sm text-slate-500">
          It may have been deleted, or the link is incorrect.
        </p>
        <Link
          href="/admin/campaigns"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={15} /> Back to campaigns
        </Link>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        {loading ? (
          <div className="text-center">
            <LoaderCircle
              size={24}
              className="mx-auto animate-spin text-blue-500"
            />
            <p className="mt-3 text-xs text-slate-400">Loading campaign...</p>
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Unable to load this campaign.
          </p>
        )}
      </div>
    );
  }

  const { campaign, recipients, pagination } = report;
  const processed =
    campaign.sentCount + campaign.failedCount + campaign.skippedCount;
  const pct = (value: number) =>
    campaign.totalRecipients > 0
      ? `${(value / campaign.totalRecipients) * 100}%`
      : "0%";

  const canLaunch =
    campaign.status === "DRAFT" || campaign.status === "SCHEDULED";
  const canCancel = ["SCHEDULED", "RUNNING", "PAUSED"].includes(
    campaign.status,
  );
  const canRetry =
    (campaign.status === "COMPLETED" || campaign.status === "FAILED") &&
    campaign.failedCount > 0;

  const templateParams = Array.isArray(details?.templateParams)
    ? (details?.templateParams as string[]).map(String)
    : [];

  const tabCount = (key: TabKey) => {
    switch (key) {
      case "SENT":
        return campaign.sentCount;
      case "FAILED":
        return campaign.failedCount;
      case "QUEUED":
        return campaign.queuedCount;
      case "SKIPPED":
        return campaign.skippedCount;
      default:
        return campaign.totalRecipients;
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      {notice && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            notice.type === "error"
              ? "border-red-100 bg-red-50 text-red-800"
              : "border-blue-100 bg-blue-50 text-blue-800"
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="opacity-70 hover:opacity-100"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Header */}
      <section>
        <Link
          href="/admin/campaigns"
          className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft size={14} />
          Back to campaigns
        </Link>

        <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[28px] font-semibold tracking-[-0.05em] text-slate-950 sm:text-[34px]">
                {campaign.campaignName}
              </h1>
              <CampaignStatusBadge status={campaign.status} />
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-500">
              {details
                ? `${OBJECTIVE_LABELS[details.objective] ?? details.objective} · ${segmentLabel(details.audienceSegment)} · Template ${campaign.template.name}`
                : `Template ${campaign.template.name}`}
              {details?.createdBy
                ? ` · Created by ${details.createdBy.name}`
                : ""}
            </p>
            {details?.status === "SCHEDULED" && details.scheduledAt && (
              <p className="mt-1 text-xs font-medium text-blue-700">
                Scheduled for {formatDateTime(details.scheduledAt)}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canLaunch && (
              <button
                type="button"
                onClick={() => runAction("launch")}
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-[11px] font-semibold text-white shadow-lg shadow-blue-600/15 hover:bg-blue-700 disabled:opacity-60"
              >
                <Send size={14} /> Launch now
              </button>
            )}
            {campaign.status === "RUNNING" && (
              <button
                type="button"
                onClick={() => runAction("pause")}
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 text-[11px] font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-60"
              >
                <Pause size={14} /> Pause
              </button>
            )}
            {campaign.status === "PAUSED" && (
              <button
                type="button"
                onClick={() => runAction("resume")}
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-[11px] font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                <Play size={14} /> Resume
              </button>
            )}
            {canRetry && (
              <button
                type="button"
                onClick={() => runAction("retry")}
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-[11px] font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                <RotateCcw size={14} /> Retry{" "}
                {formatNumber(campaign.failedCount)} failed
              </button>
            )}
            {canCancel && (
              <button
                type="button"
                onClick={() => runAction("cancel")}
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60"
              >
                <X size={14} /> Cancel
              </button>
            )}
            <button
              type="button"
              onClick={exportReport}
              disabled={exporting}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              {exporting ? (
                <LoaderCircle size={14} className="animate-spin" />
              ) : (
                <ArrowDownToLine size={14} />
              )}
              Export CSV
            </button>
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-slate-900">
            {isActive ? "Sending in progress" : "Progress"}
          </p>
          <p className="text-xs text-slate-500">
            {formatNumber(processed)} of{" "}
            {formatNumber(campaign.totalRecipients)} processed
            {isActive && (
              <span className="ml-2 inline-flex items-center gap-1 text-violet-600">
                <LoaderCircle size={12} className="animate-spin" /> live
              </span>
            )}
          </p>
        </div>

        <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-emerald-500 transition-all"
            style={{ width: pct(campaign.sentCount) }}
          />
          <div
            className="h-full bg-rose-500 transition-all"
            style={{ width: pct(campaign.failedCount) }}
          />
          <div
            className="h-full bg-amber-400 transition-all"
            style={{ width: pct(campaign.skippedCount) }}
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[10px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Sent
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" /> Failed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" /> Skipped
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-200" /> Waiting
          </span>
        </div>
      </section>

      {/* Metrics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Recipients"
          value={formatNumber(campaign.totalRecipients)}
          caption="Contacts selected for this campaign"
          icon={MessageCircle}
          tone="blue"
        />
        <MetricCard
          label="Sent"
          value={formatNumber(campaign.sentCount)}
          caption="Accepted by WhatsApp"
          icon={CheckCircle2}
          tone="green"
        />
        <MetricCard
          label="Failed"
          value={formatNumber(campaign.failedCount)}
          caption="Rejected by WhatsApp. See the reason below"
          icon={CircleAlert}
          tone="red"
        />
        <MetricCard
          label="In queue / skipped"
          value={`${formatNumber(campaign.queuedCount)} / ${formatNumber(campaign.skippedCount)}`}
          caption="Waiting to send / not eligible"
          icon={Clock3}
          tone="amber"
        />
      </section>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* Recipients table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-1.5">
              {TABS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setTab(item.key);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold transition ${
                    tab === item.key
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[9px] ${
                      tab === item.key
                        ? "bg-white/20"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    {formatNumber(tabCount(item.key))}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative min-w-0 lg:w-[260px]">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search name or phone..."
                aria-label="Search recipients"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-[11px] outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70">
                  <th className="px-5 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Contact
                  </th>
                  <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Phone
                  </th>
                  <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Status
                  </th>
                  <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Details
                  </th>
                  <th className="px-5 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody
                className={`divide-y divide-slate-100 transition-opacity ${
                  loading ? "opacity-50" : ""
                }`}
              >
                {recipients.map((recipient) => {
                  const hint = explainError(recipient.errorCode);
                  const time =
                    recipient.sentAt ??
                    recipient.failedAt ??
                    recipient.queuedAt;

                  return (
                    <tr
                      key={recipient.id}
                      className="align-top transition hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4 text-[11px] font-semibold text-slate-800">
                        {recipient.nameSnapshot}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-[11px] text-slate-600">
                        {formatPhone(recipient.phoneSnapshot)}
                      </td>
                      <td className="px-3 py-4">
                        <RecipientStatusBadge status={recipient.status} />
                      </td>
                      <td className="max-w-[360px] px-3 py-4">
                        {recipient.status === "FAILED" && (
                          <>
                            <p className="text-[11px] leading-5 text-rose-700">
                              {recipient.errorMessage ?? "Unknown error"}
                              {recipient.errorCode ? (
                                <span className="ml-1.5 rounded bg-rose-50 px-1.5 py-0.5 text-[9px] font-semibold text-rose-600">
                                  {recipient.errorCode}
                                </span>
                              ) : null}
                            </p>
                            {hint && (
                              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                                {hint}
                              </p>
                            )}
                          </>
                        )}
                        {recipient.status === "SKIPPED" && (
                          <p className="text-[11px] leading-5 text-amber-700">
                            {recipient.errorMessage ?? "Not eligible"}
                          </p>
                        )}
                        {recipient.status === "SENT" && (
                          <p
                            className="truncate text-[10px] text-slate-400"
                            title={recipient.whatsappMessageId ?? ""}
                          >
                            ID {recipient.whatsappMessageId?.slice(-14) ?? "—"}
                          </p>
                        )}
                        {(recipient.status === "QUEUED" ||
                          recipient.status === "PROCESSING") && (
                          <p className="text-[10px] text-slate-400">
                            Waiting to be sent
                          </p>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-[10px] text-slate-500">
                        {time ? formatDateTime(time) : "—"}
                      </td>
                    </tr>
                  );
                })}

                {recipients.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-14 text-center">
                      <p className="text-sm font-semibold text-slate-800">
                        {campaign.totalRecipients === 0
                          ? "No recipients yet"
                          : "No messages match this view"}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {campaign.totalRecipients === 0
                          ? "Recipients appear here after the campaign is launched."
                          : "Try another tab or search term."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-[10px] text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {pagination.total ? (page - 1) * PAGE_SIZE + 1 : 0}–
                {Math.min(page * PAGE_SIZE, pagination.total)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800">
                {formatNumber(pagination.total)}
              </span>
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={13} />
                Previous
              </button>

              {pageWindow(page, Math.max(1, pagination.totalPages)).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    aria-current={page === pageNumber ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-lg px-2 text-[10px] font-semibold transition ${
                      page === pageNumber
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ),
              )}

              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() =>
                  setPage((value) => Math.min(pagination.totalPages, value + 1))
                }
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="space-y-5 xl:sticky xl:top-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-4">
              <p className="text-sm font-semibold text-slate-900">
                Message sent
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                {campaign.template.name} · {campaign.template.language}
              </p>
            </div>
            <div className="bg-[#f0f2ed] p-4">
              <div className="rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <MessageSquareText size={14} className="text-emerald-600" />
                  Aarya Loans Solution
                </div>
                {campaign.template.headerText && (
                  <p className="mb-2 text-sm font-bold text-slate-800">
                    {renderTemplate(
                      campaign.template.headerText,
                      templateParams,
                    )}
                  </p>
                )}
                <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                  {renderTemplate(campaign.template.bodyText, templateParams)}
                </p>
                {campaign.template.footerText && (
                  <p className="mt-3 text-xs text-slate-400">
                    {campaign.template.footerText}
                  </p>
                )}
              </div>
              <p className="mt-3 text-center text-[10px] text-slate-500">
                {"{{name}}"} is replaced with each contact&apos;s name; shown as
                “Customer” here.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">Timeline</h3>
            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">Created</dt>
                <dd className="text-right font-medium text-slate-700">
                  {details ? formatDateTime(details.createdAt) : "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">Started</dt>
                <dd className="text-right font-medium text-slate-700">
                  {campaign.startedAt
                    ? formatDateTime(campaign.startedAt)
                    : "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">Finished</dt>
                <dd className="text-right font-medium text-slate-700">
                  {campaign.completedAt
                    ? formatDateTime(campaign.completedAt)
                    : "—"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
            <p className="text-xs font-semibold text-blue-950">
              About these statuses
            </p>
            <p className="mt-1.5 text-[10px] leading-5 text-blue-900/70">
              Sent means WhatsApp accepted the message for delivery. Delivery
              and read receipts are not tracked. Failed messages can be retried
              once the cause (for example a limit or an invalid number) is
              resolved.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
