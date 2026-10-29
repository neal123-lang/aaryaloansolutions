
"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Download,
  Eye,
  FileText,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Zap,
  CircleCheck,
  CircleDashed,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const performance = [
  { day: "01", sent: 32, delivered: 25 },
  { day: "03", sent: 43, delivered: 35 },
  { day: "05", sent: 37, delivered: 30 },
  { day: "07", sent: 58, delivered: 47 },
  { day: "09", sent: 48, delivered: 40 },
  { day: "11", sent: 67, delivered: 56 },
  { day: "13", sent: 53, delivered: 43 },
  { day: "15", sent: 73, delivered: 62 },
  { day: "17", sent: 62, delivered: 52 },
  { day: "19", sent: 82, delivered: 69 },
  { day: "21", sent: 68, delivered: 57 },
  { day: "23", sent: 92, delivered: 78 },
  { day: "25", sent: 78, delivered: 66 },
  { day: "27", sent: 96, delivered: 82 },
  { day: "29", sent: 86, delivered: 74 },
];

const campaigns = [
  {
    name: "Personal Loan — October",
    description: "Promotional template",
    status: "Completed",
    contacts: "2,450",
    delivered: "2,328",
    rate: 95,
    color: "blue",
  },
  {
    name: "Festive Business Finance",
    description: "Business loan campaign",
    status: "Completed",
    contacts: "1,820",
    delivered: "1,674",
    rate: 92,
    color: "violet",
  },
  {
    name: "Home Loan Enquiries",
    description: "Follow-up template",
    status: "Scheduled",
    contacts: "960",
    delivered: "—",
    rate: 0,
    color: "orange",
  },
];

const activities = [
  {
    icon: FileText,
    title: "Contact list imported",
    detail: "October leads · 1,240 contacts",
    time: "10:42 AM",
    color: "blue",
  },
  {
    icon: ShieldCheck,
    title: "Template approved",
    detail: "Personal loan promotional message",
    time: "09:18 AM",
    color: "green",
  },
  {
    icon: Send,
    title: "Campaign completed",
    detail: "Festive Business Finance",
    time: "Yesterday",
    color: "violet",
  },
];

const quickActions = [
  {
    title: "Create campaign",
    description: "Start a WhatsApp campaign",
    href: "/admin/campaigns/create",
    icon: Send,
    tone: "blue",
  },
  {
    title: "Import contacts",
    description: "Upload a CSV or Excel list",
    href: "/admin/contacts",
    icon: Users,
    tone: "violet",
  },
  {
    title: "Message templates",
    description: "Manage approved templates",
    href: "/admin/templates",
    icon: FileText,
    tone: "orange",
  },
];

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

function MetricCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  tone,
  trend = "up",
}: {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: React.ElementType;
  tone: string;
  trend?: "up" | "down";
}) {
  const tones: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
    orange: "bg-orange-50 text-orange-600 ring-orange-100",
    green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-[29px] font-semibold tracking-[-0.055em] text-slate-950 sm:text-[32px]">
            {value}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ring-1 ${tones[tone]}`}
        >
          <Icon size={20} strokeWidth={1.8} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold ${
            trend === "up"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {trend === "up" ? (
            <ArrowUpRight size={12} />
          ) : (
            <ArrowDownRight size={12} />
          )}
          {change}
        </span>
        <span className="text-[10px] text-slate-400">{description}</span>
      </div>

      <div
        className={`absolute -bottom-12 -right-8 h-28 w-28 rounded-full opacity-[0.035] transition group-hover:scale-125 ${
          tone === "blue"
            ? "bg-blue-600"
            : tone === "violet"
              ? "bg-violet-600"
              : tone === "orange"
                ? "bg-orange-600"
                : "bg-emerald-600"
        }`}
      />
    </div>
  );
}

function PerformanceChart({ range }: { range: string }) {
  const [showSent, setShowSent] = useState(true);
  const [showDelivered, setShowDelivered] = useState(true);

  const points = performance;
  const chartWidth = 700;
  const chartHeight = 225;
  const left = 12;
  const right = 8;
  const top = 15;
  const bottom = 28;
  const innerWidth = chartWidth - left - right;
  const innerHeight = chartHeight - top - bottom;
  const max = 110;

  const makePoints = (key: "sent" | "delivered") =>
    points
      .map((point, index) => {
        const x = left + (index / (points.length - 1)) * innerWidth;
        const y = top + innerHeight - (point[key] / max) * innerHeight;
        return `${x},${y}`;
      })
      .join(" ");

  const makeArea = (key: "sent" | "delivered") =>
    `${left},${top + innerHeight} ${makePoints(key)} ${
      left + innerWidth
    },${top + innerHeight}`;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setShowSent((value) => !value)}
            className={`flex items-center gap-2 text-[11px] font-medium ${
              showSent ? "text-slate-700" : "text-slate-400"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                showSent ? "bg-blue-600" : "bg-slate-300"
              }`}
            />
            Messages sent
          </button>
          <button
            type="button"
            onClick={() => setShowDelivered((value) => !value)}
            className={`flex items-center gap-2 text-[11px] font-medium ${
              showDelivered ? "text-slate-700" : "text-slate-400"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                showDelivered ? "bg-violet-500" : "bg-slate-300"
              }`}
            />
            Delivered
          </button>
        </div>
        <span className="text-[10px] text-slate-400">
          {range === "7 days"
            ? "Last 7 days · Demo"
            : range === "90 days"
              ? "Last 90 days · Demo"
              : "October 2026 · Demo"}
        </span>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Illustrative chart of sent and delivered messages"
        >
          <defs>
            <linearGradient id="sentArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="deliveredArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0, 25, 50, 75, 100].map((tick) => {
            const y = top + innerHeight - (tick / max) * innerHeight;
            return (
              <g key={tick}>
                <line
                  x1={left}
                  y1={y}
                  x2={chartWidth - right}
                  y2={y}
                  stroke="#e9edf4"
                  strokeDasharray="4 5"
                />
                <text
                  x={left}
                  y={y - 6}
                  fill="#94a3b8"
                  fontSize="10"
                >
                  {tick}k
                </text>
              </g>
            );
          })}

          {showSent && (
            <>
              <polygon points={makeArea("sent")} fill="url(#sentArea)" />
              <polyline
                points={makePoints("sent")}
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </>
          )}

          {showDelivered && (
            <>
              <polygon
                points={makeArea("delivered")}
                fill="url(#deliveredArea)"
              />
              <polyline
                points={makePoints("delivered")}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </>
          )}

          {points.map((point, index) => {
            if (index % 2 !== 0 && index !== points.length - 1) return null;
            const x = left + (index / (points.length - 1)) * innerWidth;
            return (
              <text
                key={point.day}
                x={x}
                y={chartHeight - 7}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
              >
                {point.day}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [range, setRange] = useState("30 days");
  const [showAllActivity, setShowAllActivity] = useState(false);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      {/* Demo-data notice */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
            <Sparkles size={16} />
          </div>
          <div>
            <p className="text-xs font-semibold text-blue-950">
              Preview dashboard
            </p>
            <p className="mt-0.5 text-[10px] leading-4 text-blue-700/80">
              Sample metrics are displayed. Connect the Meta API to show live
              campaign data.
            </p>
          </div>
        </div>
        <span className="rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-700">
          Demo data
        </span>
      </div>

      {/* Welcome / actions */}
      <section className="relative overflow-hidden rounded-[24px] bg-[#0A1730] p-6 text-white shadow-xl shadow-blue-950/[0.08] sm:p-8 xl:p-9">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(59,130,246,0.24),transparent_42%),radial-gradient(ellipse_at_65%_120%,rgba(249,115,22,0.12),transparent_35%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="relative flex flex-col justify-between gap-8 xl:flex-row xl:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-blue-100">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              AARYA LOANS · CAMPAIGN STUDIO
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.045em] sm:text-[40px] sm:leading-[1.15]">
              Your campaign command
              <br className="hidden sm:block" /> centre.
              <span className="text-orange-400"> One clear view.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300/75">
              Monitor outreach, organise customer contacts, and manage your
              WhatsApp campaign workflow from one workspace.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/admin/campaigns/create"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500"
              >
                <Plus size={16} />
                Create campaign
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/admin/contacts"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                <Users size={15} />
                Manage contacts
              </Link>
            </div>
          </div>

          <div className="grid w-full max-w-[390px] grid-cols-2 gap-3 xl:min-w-[350px]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <MessageCircle size={18} className="text-emerald-300" />
                <span className="text-[9px] font-medium text-slate-400">
                  PREVIEW
                </span>
              </div>
              <p className="mt-5 text-2xl font-semibold tracking-tight">—</p>
              <p className="mt-1 text-[10px] text-slate-400">
                API connection
              </p>
              <p className="mt-3 text-[9px] font-medium text-amber-300">
                Awaiting integration
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <Users size={18} className="text-blue-300" />
                <span className="text-[9px] font-medium text-slate-400">
                  PREVIEW
                </span>
              </div>
              <p className="mt-5 text-2xl font-semibold tracking-tight">—</p>
              <p className="mt-1 text-[10px] text-slate-400">
                Active contacts
              </p>
              <p className="mt-3 text-[9px] font-medium text-slate-400">
                Import to begin
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page controls */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-950">
            Performance overview
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Illustrative campaign metrics for the dashboard preview.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600">
            <CalendarDays size={15} className="text-slate-400" />
            October 2026
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <Download size={15} />
            Export view
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <MetricCard
          title="Total contacts"
          value="12,480"
          change="+12.8%"
          description="vs. previous period"
          icon={Users}
          tone="blue"
        />
        <MetricCard
          title="Messages sent"
          value="24,860"
          change="+8.4%"
          description="vs. previous period"
          icon={Send}
          tone="violet"
        />
        <MetricCard
          title="Delivery rate"
          value="94.2%"
          change="+2.1%"
          description="vs. previous period"
          icon={CircleCheck}
          tone="green"
        />
        <MetricCard
          title="Active campaigns"
          value="08"
          change="2 scheduled"
          description="in this workspace"
          icon={Zap}
          tone="orange"
        />
      </section>

      {/* Main chart + channel status */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Messaging performance
                  </h3>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Sent vs. delivered messages
                  </p>
                </div>
              </div>
              <p className="mt-5 text-[30px] font-semibold tracking-[-0.05em] text-slate-950">
                24,860
                <span className="ml-2 text-xs font-medium tracking-normal text-slate-400">
                  messages
                </span>
              </p>
            </div>
            <div className="relative">
              <select
                value={range}
                onChange={(event) => setRange(event.target.value)}
                aria-label="Chart time range"
                className="h-9 appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-[10px] font-medium text-slate-600 outline-none focus:border-blue-400"
              >
                <option>7 days</option>
                <option>30 days</option>
                <option>90 days</option>
              </select>
              <ChevronDown
                size={13}
                className="pointer-events-none absolute right-2.5 top-3 text-slate-400"
              />
            </div>
          </div>
          <div className="mt-5">
            <PerformanceChart range={range} />
          </div>
          <p className="mt-3 border-t border-slate-100 pt-3 text-[10px] leading-5 text-slate-400">
            Illustrative trend only. Replace this dataset with actual campaign
            analytics from your backend.
          </p>
        </div>

        {/* WhatsApp connection card */}
        <div className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 sm:p-6">
          <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-100/50 blur-2xl" />

          <div className="relative flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                WhatsApp integration
              </h3>
              <p className="mt-1 text-[10px] text-slate-400">
                Official Meta Business Platform
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Smartphone size={19} />
            </div>
          </div>

          <div className="relative mt-6 rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
            <div className="flex items-center gap-2">
              <CircleDashed size={17} className="text-amber-600" />
              <span className="text-xs font-semibold text-amber-900">
                Setup required
              </span>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-amber-800/80">
              Connect your WhatsApp Business Account before sending campaigns
              or retrieving delivery statistics.
            </p>
          </div>

          <div className="relative mt-5 space-y-4">
            {[
              { label: "Business account", status: "Not verified" },
              { label: "Phone number", status: "Not connected" },
              { label: "Message templates", status: "Awaiting sync" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3"
              >
                <span className="text-[11px] text-slate-500">
                  {item.label}
                </span>
                <span className="text-[10px] font-medium text-slate-400">
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <div className="relative mt-auto pt-6">
            <a
              href="/admin/whatsapp"
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0A1730] text-xs font-semibold text-white transition hover:bg-blue-950"
            >
              Configure integration
              <ArrowRight size={15} />
            </a>
            <p className="mt-3 text-center text-[9px] text-slate-400">
              Status is illustrative until connected to Meta.
            </p>
          </div>
        </div>
      </section>

      {/* Campaigns and activity */}
      <section className="grid grid-cols-1 gap-5 2xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.8fr)]">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Recent campaigns
              </h3>
              <p className="mt-1 text-[10px] text-slate-400">
                Campaign activity · sample records
              </p>
            </div>
            <a
              href="/admin/campaigns"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 transition hover:text-blue-700"
            >
              View all <ArrowRight size={13} />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[570px] text-left">
              <thead>
                <tr className="bg-slate-50/70">
                  <th className="px-5 py-3 text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:px-6">
                    Campaign
                  </th>
                  <th className="px-4 py-3 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Audience
                  </th>
                  <th className="px-4 py-3 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Delivery
                  </th>
                  <th className="px-5 py-3 text-right text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:px-6">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {campaigns.map((campaign) => (
                  <tr
                    key={campaign.name}
                    className="transition hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            campaign.color === "blue"
                              ? "bg-blue-50 text-blue-600"
                              : campaign.color === "violet"
                                ? "bg-violet-50 text-violet-600"
                                : "bg-orange-50 text-orange-600"
                          }`}
                        >
                          <MessageCircle size={16} />
                        </div>
                        <div>
                          <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800">
                            {campaign.name}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {campaign.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[11px] font-medium text-slate-600">
                      {campaign.contacts}
                    </td>
                    <td className="px-4 py-4">
                      {campaign.rate > 0 ? (
                        <>
                          <p className="text-[11px] font-semibold text-slate-700">
                            {campaign.rate}%
                          </p>
                          <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                campaign.color === "violet"
                                  ? "bg-violet-500"
                                  : "bg-blue-600"
                              }`}
                              style={{ width: `${campaign.rate}%` }}
                            />
                          </div>
                        </>
                      ) : (
                        <span className="text-[11px] text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right sm:px-6">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-[9px] font-semibold ${
                          campaign.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            campaign.status === "Completed"
                              ? "bg-emerald-500"
                              : "bg-orange-500"
                          }`}
                        />
                        {campaign.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
            <p className="text-[10px] text-slate-400">
              Showing 3 sample campaigns
            </p>
            <a
              href="/admin/campaigns/create"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              <Plus size={13} />
              New campaign
            </a>
          </div>
        </div>

        {/* Activity feed */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Recent activity
              </h3>
              <p className="mt-1 text-[10px] text-slate-400">
                Illustrative workspace events
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllActivity((value) => !value)}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Toggle activity details"
            >
              <MoreHorizontal size={19} />
            </button>
          </div>

          <div className="relative mt-6 space-y-6">
            <div className="absolute bottom-6 left-[17px] top-5 w-px bg-slate-100" />

            {(showAllActivity
              ? [...activities, ...activities.slice(0, 1)]
              : activities
            ).map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={`${activity.title}-${index}`} className="relative flex gap-3.5">
                  <div
                    className={`relative z-10 flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-xl ring-4 ring-white ${
                      activity.color === "blue"
                        ? "bg-blue-50 text-blue-600"
                        : activity.color === "green"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-violet-50 text-violet-600"
                    }`}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="text-[11px] font-semibold text-slate-800">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-slate-400">
                      {activity.detail}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-[9px] text-slate-400">
                      <Clock3 size={11} />
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <a
              href="/admin/reports"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-[11px] font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700"
            >
              View campaign reports
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section>
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Quick access
          </h2>
          <p className="mt-1 text-[10px] text-slate-400">
            Shortcuts for your everyday workflow
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <a
                key={action.title}
                href={action.href}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] transition group-hover:scale-105 ${
                    action.tone === "blue"
                      ? "bg-blue-50 text-blue-600"
                      : action.tone === "violet"
                        ? "bg-violet-50 text-violet-600"
                        : "bg-orange-50 text-orange-600"
                  }`}
                >
                  <Icon size={21} strokeWidth={1.8} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-slate-900">
                    {action.title}
                  </p>
                  <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
                    {action.description}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-5 text-[10px] text-slate-400 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} Aarya Loans Solution Pvt. Ltd.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={12} />
            Internal workspace
          </span>
          <span>Campaign analytics preview</span>
        </div>
      </footer>
    </div>
  );
}
