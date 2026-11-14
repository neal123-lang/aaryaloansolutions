// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   ArrowDownToLine,
//   ArrowRight,
//   ArrowUpRight,
//   CalendarDays,
//   CheckCircle2,
//   ChevronDown,
//   Clock3,
//   Copy,
//   Ellipsis,
//   Eye,
//   FileText,
//   Filter,
//   MessageCircle,
//   Pause,
//   Play,
//   Plus,
//   Search,
//   Send,
//   Settings2,
//   ShieldCheck,
//   Sparkles,
//   Target,
//   Trash2,
//   Users,
//   X,
//   Zap,
//   CircleAlert,
//   BarChart3,
// } from "lucide-react";

// type CampaignStatus = "Completed" | "Scheduled" | "Draft" | "Paused" | "Sending";

// type Campaign = {
//   id: number;
//   name: string;
//   description: string;
//   template: string;
//   audience: string;
//   segment: string;
//   status: CampaignStatus;
//   sent: number;
//   delivered: number;
//   read: number;
//   replied: number;
//   date: string;
//   color: string;
// };

// const initialCampaigns: Campaign[] = [
//   {
//     id: 1,
//     name: "Personal Loan — October",
//     description: "Personal loan promotional outreach",
//     template: "personal_loan_october",
//     audience: "2,450",
//     segment: "Personal Loan",
//     status: "Completed",
//     sent: 2450,
//     delivered: 2328,
//     read: 1840,
//     replied: 216,
//     date: "28 Oct 2026",
//     color: "blue",
//   },
//   {
//     id: 2,
//     name: "Festive Business Finance",
//     description: "Business finance promotional campaign",
//     template: "business_festive_offer",
//     audience: "1,820",
//     segment: "Business Loan",
//     status: "Completed",
//     sent: 1820,
//     delivered: 1674,
//     read: 1252,
//     replied: 143,
//     date: "26 Oct 2026",
//     color: "violet",
//   },
//   {
//     id: 3,
//     name: "Home Loan Enquiries",
//     description: "Follow-up for eligible enquiries",
//     template: "home_loan_followup",
//     audience: "960",
//     segment: "Home Loan",
//     status: "Scheduled",
//     sent: 0,
//     delivered: 0,
//     read: 0,
//     replied: 0,
//     date: "31 Oct 2026",
//     color: "orange",
//   },
//   {
//     id: 4,
//     name: "Working Capital Outreach",
//     description: "Working capital finance awareness",
//     template: "working_capital_intro",
//     audience: "1,240",
//     segment: "Working Capital",
//     status: "Draft",
//     sent: 0,
//     delivered: 0,
//     read: 0,
//     replied: 0,
//     date: "Not scheduled",
//     color: "emerald",
//   },
//   {
//     id: 5,
//     name: "Car Loan Prospects",
//     description: "Vehicle finance campaign",
//     template: "car_loan_prospects",
//     audience: "785",
//     segment: "Car Loan",
//     status: "Paused",
//     sent: 420,
//     delivered: 386,
//     read: 254,
//     replied: 31,
//     date: "24 Oct 2026",
//     color: "cyan",
//   },
//   {
//     id: 6,
//     name: "Personal Loan — Follow-up",
//     description: "Follow-up to previous enquiries",
//     template: "personal_loan_followup",
//     audience: "640",
//     segment: "Personal Loan",
//     status: "Sending",
//     sent: 312,
//     delivered: 296,
//     read: 218,
//     replied: 27,
//     date: "29 Oct 2026",
//     color: "blue",
//   },
// ];

// const statusOptions = [
//   "All statuses",
//   "Completed",
//   "Scheduled",
//   "Draft",
//   "Paused",
//   "Sending",
// ];

// const segments = [
//   "Personal Loan",
//   "Business Loan",
//   "Home Loan",
//   "Working Capital",
//   "Car Loan",
// ];

// const formatNumber = (value: number) =>
//   new Intl.NumberFormat("en-IN").format(value);

// const rate = (value: number, total: number) =>
//   total > 0 ? `${((value / total) * 100).toFixed(1)}%` : "—";

// function StatusBadge({ status }: { status: CampaignStatus }) {
//   const styles: Record<CampaignStatus, string> = {
//     Completed: "bg-emerald-50 text-emerald-700 ring-emerald-100",
//     Scheduled: "bg-blue-50 text-blue-700 ring-blue-100",
//     Draft: "bg-slate-100 text-slate-600 ring-slate-200",
//     Paused: "bg-amber-50 text-amber-700 ring-amber-100",
//     Sending: "bg-violet-50 text-violet-700 ring-violet-100",
//   };

//   const dotStyles: Record<CampaignStatus, string> = {
//     Completed: "bg-emerald-500",
//     Scheduled: "bg-blue-500",
//     Draft: "bg-slate-400",
//     Paused: "bg-amber-500",
//     Sending: "bg-violet-500",
//   };

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ring-1 ring-inset ${styles[status]}`}
//     >
//       <span
//         className={`h-1.5 w-1.5 rounded-full ${dotStyles[status]} ${
//           status === "Sending" ? "animate-pulse" : ""
//         }`}
//       />
//       {status}
//     </span>
//   );
// }

// function CampaignIcon({ color }: { color: string }) {
//   const styles: Record<string, string> = {
//     blue: "bg-blue-50 text-blue-600",
//     violet: "bg-violet-50 text-violet-600",
//     orange: "bg-orange-50 text-orange-600",
//     emerald: "bg-emerald-50 text-emerald-600",
//     cyan: "bg-cyan-50 text-cyan-600",
//   };

//   return (
//     <div
//       className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] ${
//         styles[color] || styles.blue
//       }`}
//     >
//       <MessageCircle size={18} strokeWidth={1.8} />
//     </div>
//   );
// }

// function MetricCard({
//   label,
//   value,
//   caption,
//   icon: Icon,
//   tone,
// }: {
//   label: string;
//   value: string;
//   caption: string;
//   icon: React.ElementType;
//   tone: string;
// }) {
//   const styles: Record<string, string> = {
//     blue: "bg-blue-50 text-blue-600",
//     violet: "bg-violet-50 text-violet-600",
//     green: "bg-emerald-50 text-emerald-600",
//     orange: "bg-orange-50 text-orange-600",
//   };

//   return (
//     <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/40">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <p className="text-xs font-medium text-slate-500">{label}</p>
//           <p className="mt-3 text-[30px] font-semibold tracking-[-0.055em] text-slate-950">
//             {value}
//           </p>
//         </div>
//         <div
//           className={`flex h-10 w-10 items-center justify-center rounded-[13px] ${styles[tone]}`}
//         >
//           <Icon size={19} strokeWidth={1.8} />
//         </div>
//       </div>
//       <p className="mt-3 text-[10px] leading-5 text-slate-400">{caption}</p>
//     </div>
//   );
// }

// export default function CampaignsPage() {
//   const [campaigns, setCampaigns] = useState(initialCampaigns);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All statuses");
//   const [segmentFilter, setSegmentFilter] = useState("All segments");
//   const [selected, setSelected] = useState<number[]>([]);
//   const [openMenu, setOpenMenu] = useState<number | null>(null);
//   const [showFilters, setShowFilters] = useState(false);
//   const [notice, setNotice] = useState("");
//   const [detailCampaign, setDetailCampaign] = useState<Campaign | null>(null);

//   const filtered = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     return campaigns.filter((campaign) => {
//       const matchesQuery =
//         !query ||
//         [
//           campaign.name,
//           campaign.description,
//           campaign.template,
//           campaign.segment,
//         ].some((value) => value.toLowerCase().includes(query));

//       const matchesStatus =
//         statusFilter === "All statuses" || campaign.status === statusFilter;

//       const matchesSegment =
//         segmentFilter === "All segments" ||
//         campaign.segment === segmentFilter;

//       return matchesQuery && matchesStatus && matchesSegment;
//     });
//   }, [campaigns, search, statusFilter, segmentFilter]);

//   const totalSent = campaigns.reduce((sum, campaign) => sum + campaign.sent, 0);
//   const totalDelivered = campaigns.reduce(
//     (sum, campaign) => sum + campaign.delivered,
//     0,
//   );
//   const totalReplies = campaigns.reduce(
//     (sum, campaign) => sum + campaign.replied,
//     0,
//   );
//   const completed = campaigns.filter(
//     (campaign) => campaign.status === "Completed",
//   ).length;
//   const selectedOnPage =
//     filtered.length > 0 &&
//     filtered.every((campaign) => selected.includes(campaign.id));

//   function toggleSelected(id: number) {
//     setSelected((current) =>
//       current.includes(id)
//         ? current.filter((item) => item !== id)
//         : [...current, id],
//     );
//   }

//   function toggleAll() {
//     if (selectedOnPage) {
//       setSelected((current) =>
//         current.filter((id) => !filtered.some((campaign) => campaign.id === id)),
//       );
//     } else {
//       setSelected((current) =>
//         Array.from(new Set([...current, ...filtered.map((campaign) => campaign.id)])),
//       );
//     }
//   }

//   function updateStatus(id: number, status: CampaignStatus) {
//     setCampaigns((current) =>
//       current.map((campaign) =>
//         campaign.id === id ? { ...campaign, status } : campaign,
//       ),
//     );
//     setOpenMenu(null);
//     setNotice(`Campaign status changed to ${status} in this preview.`);
//   }

//   function duplicateCampaign(campaign: Campaign) {
//     const duplicate: Campaign = {
//       ...campaign,
//       id: Math.max(0, ...campaigns.map((item) => item.id)) + 1,
//       name: `${campaign.name} (Copy)`,
//       status: "Draft",
//       sent: 0,
//       delivered: 0,
//       read: 0,
//       replied: 0,
//       date: "Not scheduled",
//     };

//     setCampaigns((current) => [duplicate, ...current]);
//     setOpenMenu(null);
//     setNotice("A draft copy was created in this preview.");
//   }

//   function exportCampaigns() {
//     const headers = [
//       "Campaign",
//       "Segment",
//       "Status",
//       "Audience",
//       "Sent",
//       "Delivered",
//       "Read",
//       "Replies",
//       "Date",
//     ];

//     const rows = filtered.map((campaign) =>
//       [
//         campaign.name,
//         campaign.segment,
//         campaign.status,
//         campaign.audience,
//         campaign.sent,
//         campaign.delivered,
//         campaign.read,
//         campaign.replied,
//         campaign.date,
//       ]
//         .map((value) => `"${String(value).replace(/"/g, '""')}"`)
//         .join(","),
//     );

//     const csv = [headers.join(","), ...rows].join("\r\n");
//     const blob = new Blob(["\uFEFF" + csv], {
//       type: "text/csv;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const anchor = document.createElement("a");
//     anchor.href = url;
//     anchor.download = "aarya-campaigns.csv";
//     anchor.click();
//     URL.revokeObjectURL(url);
//   }

//   return (
//     <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
//       {notice && (
//         <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-blue-800">
//           <span>{notice}</span>
//           <button
//             type="button"
//             onClick={() => setNotice("")}
//             aria-label="Dismiss notification"
//           >
//             <X size={15} />
//           </button>
//         </div>
//       )}

//       {/* Page heading */}
//       <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
//         <div>
//           <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
//             <MessageCircle size={14} />
//             Campaign management
//           </div>
//           <div className="flex flex-wrap items-center gap-3">
//             <h1 className="text-[30px] font-semibold tracking-[-0.05em] text-slate-950 sm:text-[36px]">
//               Campaigns
//             </h1>
//             <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500">
//               {campaigns.length} campaigns
//             </span>
//           </div>
//           <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-500">
//             Plan, organise and monitor your WhatsApp campaign workflow from one
//             central workspace.
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <button
//             type="button"
//             onClick={exportCampaigns}
//             className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50"
//           >
//             <ArrowDownToLine size={15} />
//             Export report
//           </button>
//           <Link
//             href="/admin/campaigns/create"
//             className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-[11px] font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700"
//           >
//             <Plus size={15} />
//             Create campaign
//             <ArrowRight size={14} />
//           </Link>
//         </div>
//       </section>

//       {/* Demo warning */}
//       <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-100 bg-amber-50/80 px-4 py-3">
//         <div className="flex items-center gap-2.5">
//           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-amber-600 shadow-sm">
//             <CircleAlert size={16} />
//           </div>
//           <div>
//             <p className="text-xs font-semibold text-amber-950">
//               Demo campaign data
//             </p>
//             <p className="mt-0.5 text-[10px] leading-4 text-amber-800/80">
//               Metrics and campaign statuses are illustrative until connected to
//               your backend and Meta Cloud API.
//             </p>
//           </div>
//         </div>
//         <span className="rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-amber-700">
//           Preview mode
//         </span>
//       </div>

//       {/* Summary cards */}
//       <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <MetricCard
//           label="Total campaigns"
//           value={String(campaigns.length).padStart(2, "0")}
//           caption="Campaigns in this preview"
//           icon={Send}
//           tone="blue"
//         />
//         <MetricCard
//           label="Messages sent"
//           value={formatNumber(totalSent)}
//           caption="Across sample campaign records"
//           icon={MessageCircle}
//           tone="violet"
//         />
//         <MetricCard
//           label="Delivery rate"
//           value={rate(totalDelivered, totalSent)}
//           caption={`${formatNumber(totalDelivered)} sample deliveries`}
//           icon={CheckCircle2}
//           tone="green"
//         />
//         <MetricCard
//           label="Replies"
//           value={formatNumber(totalReplies)}
//           caption={`${completed} completed sample campaigns`}
//           icon={Target}
//           tone="orange"
//         />
//       </section>

//       {/* Featured banner */}
//       <section className="relative overflow-hidden rounded-[24px] bg-[#0A1730] p-6 text-white shadow-xl shadow-blue-950/[0.08] sm:p-8">
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(59,130,246,0.28),transparent_40%),radial-gradient(ellipse_at_65%_120%,rgba(249,115,22,0.12),transparent_38%)]" />
//         <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:32px_32px]" />

//         <div className="relative flex flex-col justify-between gap-7 xl:flex-row xl:items-center">
//           <div className="max-w-2xl">
//             <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-blue-100">
//               <Sparkles size={12} className="text-orange-400" />
//               Campaign workspace
//             </span>
//             <h2 className="mt-5 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
//               Turn your contact lists
//               <br className="hidden sm:block" /> into organised campaigns.
//             </h2>
//             <p className="mt-3 max-w-xl text-xs leading-6 text-slate-300/75">
//               Choose your audience, use an approved WhatsApp template, and
//               review consent before preparing a campaign.
//             </p>
//             <Link
//               href="/admin/campaigns/create"
//               className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-slate-950 transition hover:bg-blue-50"
//             >
//               <Zap size={15} className="text-blue-600" />
//               Build a campaign
//               <ArrowRight size={14} />
//             </Link>
//           </div>

//           <div className="grid w-full max-w-[390px] grid-cols-2 gap-3">
//             <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
//               <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
//                 <Users size={18} />
//               </div>
//               <p className="mt-5 text-2xl font-semibold tracking-tight">
//                 {formatNumber(
//                   campaigns.reduce(
//                     (sum, campaign) => sum + Number(campaign.audience.replace(/,/g, "")),
//                     0,
//                   ),
//                 )}
//               </p>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 Sample audience total
//               </p>
//             </div>
//             <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
//               <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-400/10 text-orange-300">
//                 <CalendarDays size={18} />
//               </div>
//               <p className="mt-5 text-2xl font-semibold tracking-tight">
//                 {campaigns.filter((campaign) => campaign.status === "Scheduled").length}
//               </p>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 Scheduled campaigns
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Table */}
//       <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
//         <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 sm:p-5 xl:flex-row xl:items-center">
//           <div>
//             <h2 className="text-sm font-semibold text-slate-900">
//               All campaigns
//             </h2>
//             <p className="mt-1 text-[10px] text-slate-400">
//               Review campaign status, audience and delivery performance.
//             </p>
//           </div>

//           <div className="flex flex-col gap-2 sm:flex-row">
//             <div className="relative min-w-0 sm:w-[260px]">
//               <Search
//                 size={15}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 placeholder="Search campaigns..."
//                 aria-label="Search campaigns"
//                 className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-[11px] outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//               />
//             </div>
//             <button
//               type="button"
//               onClick={() => setShowFilters((value) => !value)}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-3 text-[11px] font-semibold transition ${
//                 showFilters
//                   ? "border-blue-200 bg-blue-50 text-blue-700"
//                   : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
//               }`}
//             >
//               <Settings2 size={14} />
//               Filters
//               <ChevronDown size={13} />
//             </button>
//           </div>
//         </div>

//         {showFilters && (
//           <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-slate-50/70 p-4">
//             <select
//               value={statusFilter}
//               onChange={(event) => setStatusFilter(event.target.value)}
//               aria-label="Filter by campaign status"
//               className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-[11px] text-slate-600 outline-none focus:border-blue-400"
//             >
//               {statusOptions.map((status) => (
//                 <option key={status}>{status}</option>
//               ))}
//             </select>
//             <select
//               value={segmentFilter}
//               onChange={(event) => setSegmentFilter(event.target.value)}
//               aria-label="Filter by audience segment"
//               className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-[11px] text-slate-600 outline-none focus:border-blue-400"
//             >
//               <option>All segments</option>
//               {segments.map((segment) => (
//                 <option key={segment}>{segment}</option>
//               ))}
//             </select>
//             <button
//               type="button"
//               onClick={() => {
//                 setStatusFilter("All statuses");
//                 setSegmentFilter("All segments");
//                 setSearch("");
//               }}
//               className="inline-flex h-10 items-center gap-1.5 px-2 text-[10px] font-semibold text-slate-500 hover:text-blue-700"
//             >
//               <X size={13} />
//               Clear filters
//             </button>
//           </div>
//         )}

//         {selected.length > 0 && (
//           <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 bg-blue-50/70 px-4 py-3">
//             <p className="text-[11px] font-semibold text-blue-900">
//               {selected.length} campaign{selected.length !== 1 ? "s" : ""} selected
//             </p>
//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={() => {
//                   const selectedRows = campaigns.filter((campaign) =>
//                     selected.includes(campaign.id),
//                   );
//                   const headers = ["Name", "Status", "Audience", "Sent", "Delivered"];
//                   const rows = selectedRows.map((campaign) =>
//                     [
//                       campaign.name,
//                       campaign.status,
//                       campaign.audience,
//                       campaign.sent,
//                       campaign.delivered,
//                     ]
//                       .map((value) => `"${String(value).replace(/"/g, '""')}"`)
//                       .join(","),
//                   );
//                   const blob = new Blob(
//                     ["\uFEFF" + [headers.join(","), ...rows].join("\r\n")],
//                     { type: "text/csv;charset=utf-8;" },
//                   );
//                   const url = URL.createObjectURL(blob);
//                   const anchor = document.createElement("a");
//                   anchor.href = url;
//                   anchor.download = "selected-campaigns.csv";
//                   anchor.click();
//                   URL.revokeObjectURL(url);
//                 }}
//                 className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 text-[10px] font-semibold text-blue-700"
//               >
//                 <ArrowDownToLine size={13} />
//                 Export selected
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setNotice("Bulk sending and scheduling are disabled until the Meta API backend is connected.")}
//                 className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-[10px] font-semibold text-white"
//               >
//                 <Play size={13} />
//                 Review selected
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setSelected([])}
//                 className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-semibold text-slate-600"
//               >
//                 <X size={13} />
//                 Clear selection
//               </button>
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[1050px] text-left">
//             <thead>
//               <tr className="border-b border-slate-100 bg-slate-50/70">
//                 <th className="w-12 px-5 py-3.5">
//                   <input
//                     type="checkbox"
//                     checked={selectedOnPage}
//                     onChange={toggleAll}
//                     aria-label="Select all filtered campaigns"
//                     className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
//                   />
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Campaign
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Audience
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Messages sent
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Delivery
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Status
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Date
//                 </th>
//                 <th className="px-5 py-3.5 text-right text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {filtered.map((campaign) => (
//                 <tr
//                   key={campaign.id}
//                   className={`transition hover:bg-slate-50/80 ${
//                     selected.includes(campaign.id) ? "bg-blue-50/30" : ""
//                   }`}
//                 >
//                   <td className="px-5 py-4">
//                     <input
//                       type="checkbox"
//                       checked={selected.includes(campaign.id)}
//                       onChange={() => toggleSelected(campaign.id)}
//                       aria-label={`Select ${campaign.name}`}
//                       className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
//                     />
//                   </td>
//                   <td className="px-3 py-4">
//                     <div className="flex items-center gap-3">
//                       <CampaignIcon color={campaign.color} />
//                       <div className="min-w-0">
//                         <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800">
//                           {campaign.name}
//                         </p>
//                         <p className="mt-1 max-w-[240px] truncate text-[10px] text-slate-400">
//                           {campaign.description}
//                         </p>
//                         <p className="mt-1 text-[9px] text-slate-400">
//                           {campaign.template}
//                         </p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-3 py-4">
//                     <p className="text-[11px] font-semibold text-slate-700">
//                       {campaign.audience}
//                     </p>
//                     <p className="mt-1 text-[10px] text-slate-400">
//                       {campaign.segment}
//                     </p>
//                   </td>
//                   <td className="px-3 py-4">
//                     <p className="text-[11px] font-semibold text-slate-700">
//                       {formatNumber(campaign.sent)}
//                     </p>
//                     <p className="mt-1 text-[10px] text-slate-400">
//                       {campaign.sent ? `${formatNumber(campaign.read)} read` : "Not started"}
//                     </p>
//                   </td>
//                   <td className="px-3 py-4">
//                     {campaign.sent > 0 ? (
//                       <>
//                         <div className="flex items-center justify-between gap-3">
//                           <span className="text-[11px] font-semibold text-slate-700">
//                             {rate(campaign.delivered, campaign.sent)}
//                           </span>
//                           <span className="text-[9px] text-slate-400">
//                             {formatNumber(campaign.delivered)}
//                           </span>
//                         </div>
//                         <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
//                           <div
//                             className="h-full rounded-full bg-blue-600"
//                             style={{
//                               width: `${(campaign.delivered / campaign.sent) * 100}%`,
//                             }}
//                           />
//                         </div>
//                       </>
//                     ) : (
//                       <span className="text-[10px] text-slate-400">—</span>
//                     )}
//                   </td>
//                   <td className="px-3 py-4">
//                     <StatusBadge status={campaign.status} />
//                   </td>
//                   <td className="whitespace-nowrap px-3 py-4 text-[10px] text-slate-500">
//                     {campaign.date}
//                   </td>
//                   <td className="px-5 py-4 text-right">
//                     <div className="relative inline-flex">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setOpenMenu((current) =>
//                             current === campaign.id ? null : campaign.id,
//                           )
//                         }
//                         aria-label={`Actions for ${campaign.name}`}
//                         aria-expanded={openMenu === campaign.id}
//                         className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//                       >
//                         <Ellipsis size={18} />
//                       </button>

//                       {openMenu === campaign.id && (
//                         <div className="absolute right-0 top-9 z-30 w-48 rounded-xl border border-slate-200 bg-white p-1.5 text-left shadow-xl shadow-slate-900/10">
//                           <button
//                             type="button"
//                             onClick={() => {
//                               setDetailCampaign(campaign);
//                               setOpenMenu(null);
//                             }}
//                             className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-slate-600 hover:bg-slate-50"
//                           >
//                             <Eye size={14} /> View details
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => duplicateCampaign(campaign)}
//                             className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-slate-600 hover:bg-slate-50"
//                           >
//                             <Copy size={14} /> Duplicate as draft
//                           </button>
//                           {campaign.status === "Sending" ? (
//                             <button
//                               type="button"
//                               onClick={() => updateStatus(campaign.id, "Paused")}
//                               className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-amber-700 hover:bg-amber-50"
//                             >
//                               <Pause size={14} /> Pause (preview)
//                             </button>
//                           ) : campaign.status === "Paused" ||
//                             campaign.status === "Draft" ? (
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 setNotice(
//                                   "Sending is disabled in preview mode. Connect the Meta API before launching campaigns.",
//                                 )
//                               }
//                               className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-emerald-700 hover:bg-emerald-50"
//                             >
//                               <Play size={14} /> Review launch
//                             </button>
//                           ) : null}
//                           <button
//                             type="button"
//                             onClick={() => {
//                               setCampaigns((current) =>
//                                 current.filter((item) => item.id !== campaign.id),
//                               );
//                               setSelected((current) =>
//                                 current.filter((id) => id !== campaign.id),
//                               );
//                               setOpenMenu(null);
//                               setNotice("Campaign removed from this preview.");
//                             }}
//                             className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-rose-600 hover:bg-rose-50"
//                           >
//                             <Trash2 size={14} /> Remove from preview
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}

//               {filtered.length === 0 && (
//                 <tr>
//                   <td colSpan={8} className="px-5 py-16 text-center">
//                     <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//                       <Search size={20} />
//                     </div>
//                     <p className="mt-4 text-sm font-semibold text-slate-800">
//                       No campaigns found
//                     </p>
//                     <p className="mt-1 text-xs text-slate-400">
//                       Try another search term or change your filters.
//                     </p>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSearch("");
//                         setStatusFilter("All statuses");
//                         setSegmentFilter("All segments");
//                       }}
//                       className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-800"
//                     >
//                       Clear filters
//                     </button>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
//           <p className="text-[10px] text-slate-500">
//             Showing{" "}
//             <span className="font-semibold text-slate-800">{filtered.length}</span>{" "}
//             campaign{filtered.length !== 1 ? "s" : ""}
//           </p>
//           <p className="text-[10px] text-slate-400">
//             Sample data · Not live Meta delivery statistics
//           </p>
//         </div>
//       </section>

//       {/* Workflow note */}
//       <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
//         <div className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//             <Users size={18} />
//           </div>
//           <div>
//             <h3 className="text-xs font-semibold text-slate-800">
//               01. Choose your audience
//             </h3>
//             <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
//               Import contact lists and filter eligible recipients.
//             </p>
//           </div>
//         </div>
//         <div className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
//             <FileText size={18} />
//           </div>
//           <div>
//             <h3 className="text-xs font-semibold text-slate-800">
//               02. Select a template
//             </h3>
//             <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
//               Use a Meta-approved template for outbound messages.
//             </p>
//           </div>
//         </div>
//         <div className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
//             <ShieldCheck size={18} />
//           </div>
//           <div>
//             <h3 className="text-xs font-semibold text-slate-800">
//               03. Review before sending
//             </h3>
//             <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
//               Validate opt-ins, opt-outs, template status and audience count.
//             </p>
//           </div>
//         </div>
//       </section>

//       <p className="px-1 text-[10px] leading-5 text-slate-400">
//         Aarya Loans Campaign Studio · Preview UI. Campaigns and actions are
//         stored only in component state. Connect a database, Meta Cloud API,
//         approved templates, consent enforcement, and server-side scheduling
//         before sending messages.
//       </p>

//       {/* Campaign details */}
//       {detailCampaign && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setDetailCampaign(null);
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="campaign-detail-title"
//             className="w-full max-w-[480px] overflow-hidden rounded-[24px] bg-white shadow-2xl"
//           >
//             <div className="flex items-start justify-between border-b border-slate-100 p-5">
//               <div className="flex items-center gap-3">
//                 <CampaignIcon color={detailCampaign.color} />
//                 <div>
//                   <h2
//                     id="campaign-detail-title"
//                     className="text-sm font-semibold text-slate-900"
//                   >
//                     {detailCampaign.name}
//                   </h2>
//                   <p className="mt-1 text-[10px] text-slate-400">
//                     {detailCampaign.template}
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setDetailCampaign(null)}
//                 aria-label="Close details"
//                 className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
//               >
//                 <X size={17} />
//               </button>
//             </div>

//             <div className="space-y-5 p-5">
//               <div className="flex items-center justify-between">
//                 <span className="text-[11px] text-slate-500">Status</span>
//                 <StatusBadge status={detailCampaign.status} />
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 {[
//                   ["Audience", detailCampaign.audience],
//                   ["Messages sent", formatNumber(detailCampaign.sent)],
//                   ["Delivered", formatNumber(detailCampaign.delivered)],
//                   ["Read", formatNumber(detailCampaign.read)],
//                   ["Replies", formatNumber(detailCampaign.replied)],
//                   ["Delivery rate", rate(detailCampaign.delivered, detailCampaign.sent)],
//                 ].map(([label, value]) => (
//                   <div
//                     key={label}
//                     className="rounded-xl border border-slate-100 bg-slate-50/70 p-3"
//                   >
//                     <p className="text-[10px] text-slate-400">{label}</p>
//                     <p className="mt-2 text-lg font-semibold tracking-tight text-slate-900">
//                       {value}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//               <div className="flex items-center justify-between text-[11px]">
//                 <span className="text-slate-400">Scheduled / activity date</span>
//                 <span className="font-medium text-slate-700">
//                   {detailCampaign.date}
//                 </span>
//               </div>
//               <p className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-[10px] leading-5 text-amber-900/80">
//                 These are illustrative values. Actual delivery and read counts
//                 must be sourced from Meta and your backend.
//               </p>
//               <button
//                 type="button"
//                 onClick={() => setDetailCampaign(null)}
//                 className="h-10 w-full rounded-xl bg-[#0A1730] text-xs font-semibold text-white hover:bg-blue-950"
//               >
//                 Close details
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Copy,
  Ellipsis,
  Eye,
  FileText,
  LoaderCircle,
  MessageCircle,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Users,
  X,
  Zap,
} from "lucide-react";

import { api } from "@/lib/api-client";
import { CampaignStatusBadge } from "@/components/campaign-status-badge";
import {
  OBJECTIVE_LABELS,
  SEGMENTS,
  STATUS_LABELS,
  campaignDate,
  formatNumber,
  segmentLabel,
  type ApiCampaign,
  type CampaignStatusApi,
} from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types and helpers                                                   */
/* ------------------------------------------------------------------ */

type Notice = { type: "info" | "error"; text: string } | null;

type Stats = {
  totalCampaigns: number;
  byStatus: Record<string, number>;
  totalRecipients: number;
  queued: number;
  sent: number;
  failed: number;
  skipped: number;
};

type ListResponse = {
  data: ApiCampaign[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type RowAction = "launch" | "pause" | "resume" | "cancel" | "retry";

const EMPTY_STATS: Stats = {
  totalCampaigns: 0,
  byStatus: {},
  totalRecipients: 0,
  queued: 0,
  sent: 0,
  failed: 0,
  skipped: 0,
};

const PAGE_SIZE = 10;
const STATUS_KEYS = Object.keys(STATUS_LABELS) as CampaignStatusApi[];
const STATUS_OPTIONS = [
  "All statuses",
  ...STATUS_KEYS.map((key) => STATUS_LABELS[key]),
];
const ICON_COLORS = [
  "bg-blue-50 text-blue-600",
  "bg-violet-50 text-violet-600",
  "bg-orange-50 text-orange-600",
  "bg-emerald-50 text-emerald-600",
  "bg-cyan-50 text-cyan-600",
];

function buildQuery(
  filters: { search: string; status: string; segment: string },
  page: number,
  limit: number,
) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (filters.search) params.set("search", filters.search);

  if (filters.status !== "All statuses") {
    const key = STATUS_KEYS.find((k) => STATUS_LABELS[k] === filters.status);
    if (key) params.set("status", key);
  }

  if (filters.segment === "All eligible contacts") {
    params.set("audienceSegment", "ALL");
  } else if (filters.segment !== "All segments") {
    const segment = SEGMENTS.find((s) => s.label === filters.segment);
    if (segment) params.set("audienceSegment", segment.value);
  }

  return params.toString();
}

function successRate(sent: number, failed: number) {
  const attempted = sent + failed;
  return attempted > 0 ? `${((sent / attempted) * 100).toFixed(1)}%` : "—";
}

function csvEscape(value: string | number) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function downloadCampaignsCsv(campaigns: ApiCampaign[], fileName: string) {
  const headers = [
    "Campaign",
    "Objective",
    "Audience",
    "Template",
    "Status",
    "Recipients",
    "Sent",
    "Failed",
    "Skipped",
    "Date",
  ];

  const rows = campaigns.map((c) =>
    [
      c.campaignName,
      OBJECTIVE_LABELS[c.objective] ?? c.objective,
      segmentLabel(c.audienceSegment),
      c.template?.name ?? "",
      STATUS_LABELS[c.status] ?? c.status,
      c.totalRecipients,
      c.sentCount,
      c.failedCount,
      c.skippedCount,
      campaignDate(c),
    ]
      .map(csvEscape)
      .join(","),
  );

  const csv = [headers.map(csvEscape).join(","), ...rows].join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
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
    violet: "bg-violet-50 text-violet-600",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/40">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-[30px] font-semibold tracking-[-0.055em] text-slate-950">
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

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<ApiCampaign[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [stats, setStats] = useState<Stats>(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [segmentFilter, setSegmentFilter] = useState("All segments");
  const [showFilters, setShowFilters] = useState(false);

  const [selected, setSelected] = useState<Record<number, ApiCampaign>>({});
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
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
    const id = ++requestId.current;

    async function load() {
      const quiet = silent.current;
      silent.current = false;
      if (!quiet) setLoading(true);

      try {
        const query = buildQuery(
          {
            search: debouncedSearch,
            status: statusFilter,
            segment: segmentFilter,
          },
          page,
          PAGE_SIZE,
        );

        const res = await api<ListResponse>(`/api/campaigns?${query}`);

        if (id !== requestId.current) return;

        if (res.data.length === 0 && page > 1) {
          setPage(Math.max(1, res.pagination.totalPages));
          return;
        }

        setCampaigns(res.data);
        setTotal(res.pagination.total);
        setTotalPages(Math.max(1, res.pagination.totalPages));
      } catch (error) {
        if (id === requestId.current) showError(error);
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    }

    load();
  }, [page, debouncedSearch, statusFilter, segmentFilter, reloadKey]);

  useEffect(() => {
    api<Stats>("/api/campaigns/stats")
      .then(setStats)
      .catch(() => {});
  }, [reloadKey]);

  // Refresh automatically while something is being sent.
  const hasActive = campaigns.some(
    (c) => c.status === "RUNNING" || c.status === "QUEUING",
  );

  useEffect(() => {
    if (!hasActive) return;

    const timer = setInterval(() => {
      silent.current = true;
      setReloadKey((key) => key + 1);
    }, 5000);

    return () => clearInterval(timer);
  }, [hasActive]);

  // Close the row menu when clicking elsewhere.
  useEffect(() => {
    if (openMenu === null) return;

    const close = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest("[data-campaign-menu]")) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [openMenu]);

  /* ------------------------------ selection ----------------------------- */

  const selectedList = Object.values(selected);
  const selectedOnPage =
    campaigns.length > 0 && campaigns.every((c) => selected[c.id]);

  function toggleSelected(campaign: ApiCampaign) {
    setSelected((current) => {
      const next = { ...current };
      if (next[campaign.id]) delete next[campaign.id];
      else next[campaign.id] = campaign;
      return next;
    });
  }

  function toggleAll() {
    setSelected((current) => {
      const next = { ...current };
      if (selectedOnPage) campaigns.forEach((c) => delete next[c.id]);
      else campaigns.forEach((c) => (next[c.id] = c));
      return next;
    });
  }

  /* ------------------------------- actions ------------------------------ */

  async function runAction(campaign: ApiCampaign, action: RowAction) {
    setOpenMenu(null);

    if (
      action === "cancel" &&
      !window.confirm(
        `Cancel "${campaign.campaignName}"? Messages not yet sent will be skipped.`,
      )
    ) {
      return;
    }

    if (
      action === "launch" &&
      !window.confirm(
        `Start "${campaign.campaignName}" now? Messages will be sent to the eligible contacts.`,
      )
    ) {
      return;
    }

    setBusyId(campaign.id);

    try {
      const res =
        action === "launch"
          ? await api<{ message?: string }>(
              `/api/campaigns/${campaign.id}/launch`,
              {
                method: "POST",
              },
            )
          : await api<{ message?: string }>(
              `/api/campaigns/${campaign.id}/action`,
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
      setBusyId(null);
    }
  }

  async function duplicate(campaign: ApiCampaign) {
    setOpenMenu(null);
    setBusyId(campaign.id);

    try {
      await api("/api/campaigns", {
        method: "POST",
        json: {
          campaignName: `${campaign.campaignName} (Copy)`.slice(0, 191),
          objective: campaign.objective,
          audienceSegment: campaign.audienceSegment ?? "ALL",
          templateId: campaign.templateId,
          templateParams: Array.isArray(campaign.templateParams)
            ? campaign.templateParams
            : [],
          scheduleType: "IMMEDIATE",
        },
      });

      setNotice({ type: "info", text: "A draft copy was created." });
      setPage(1);
      reload();
    } catch (error) {
      showError(error);
    } finally {
      setBusyId(null);
    }
  }

  async function remove(campaign: ApiCampaign) {
    setOpenMenu(null);

    if (
      !window.confirm(
        `Delete "${campaign.campaignName}"? This cannot be undone.`,
      )
    ) {
      return;
    }

    setBusyId(campaign.id);

    try {
      await api(`/api/campaigns/${campaign.id}`, { method: "DELETE" });
      setSelected((current) => {
        const next = { ...current };
        delete next[campaign.id];
        return next;
      });
      setNotice({ type: "info", text: "Campaign deleted." });
      reload();
    } catch (error) {
      showError(error);
    } finally {
      setBusyId(null);
    }
  }

  async function exportReport() {
    setExporting(true);

    try {
      const all: ApiCampaign[] = [];
      let current = 1;
      let pages = 1;

      do {
        const res = await api<ListResponse>(
          `/api/campaigns?${buildQuery(
            {
              search: debouncedSearch,
              status: statusFilter,
              segment: segmentFilter,
            },
            current,
            100,
          )}`,
        );
        all.push(...res.data);
        pages = res.pagination.totalPages;
        current += 1;
      } while (current <= pages && current <= 100);

      if (all.length === 0) {
        setNotice({ type: "info", text: "There are no campaigns to export." });
      } else {
        downloadCampaignsCsv(all, "aarya-campaigns.csv");
      }
    } catch (error) {
      showError(error);
    } finally {
      setExporting(false);
    }
  }

  function clearFilters() {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("All statuses");
    setSegmentFilter("All segments");
    setPage(1);
  }

  const scheduledCount = stats.byStatus["SCHEDULED"] ?? 0;

  /* -------------------------------- render ------------------------------ */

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

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            <MessageCircle size={14} />
            Campaign management
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[30px] font-semibold tracking-[-0.05em] text-slate-950 sm:text-[36px]">
              Campaigns
            </h1>
            <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500">
              {formatNumber(stats.totalCampaigns)} campaigns
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-500">
            Plan, organise and monitor your WhatsApp campaign workflow from one
            central workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportReport}
            disabled={exporting}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            {exporting ? (
              <LoaderCircle size={15} className="animate-spin" />
            ) : (
              <ArrowDownToLine size={15} />
            )}
            Export report
          </button>
          <Link
            href="/admin/campaigns/create"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-[11px] font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700"
          >
            <Plus size={15} />
            Create campaign
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Info note */}
      <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
          <CircleAlert size={16} />
        </div>
        <div>
          <p className="text-xs font-semibold text-blue-950">
            How message status works
          </p>
          <p className="mt-0.5 text-[10px] leading-4 text-blue-900/70">
            “Sent” means WhatsApp accepted the message. “Failed” shows the exact
            error returned by WhatsApp. Delivered and read tracking is not
            enabled.
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total campaigns"
          value={String(stats.totalCampaigns).padStart(2, "0")}
          caption="All campaigns created"
          icon={Send}
          tone="blue"
        />
        <MetricCard
          label="Messages sent"
          value={formatNumber(stats.sent)}
          caption="Accepted by WhatsApp"
          icon={MessageCircle}
          tone="violet"
        />
        <MetricCard
          label="Success rate"
          value={successRate(stats.sent, stats.failed)}
          caption="Sent out of all send attempts"
          icon={CheckCircle2}
          tone="green"
        />
        <MetricCard
          label="Failed messages"
          value={formatNumber(stats.failed)}
          caption="Open a campaign to see why"
          icon={Target}
          tone="orange"
        />
      </section>

      {/* Featured banner */}
      <section className="relative overflow-hidden rounded-[24px] bg-[#0A1730] p-6 text-white shadow-xl shadow-blue-950/[0.08] sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(59,130,246,0.28),transparent_40%),radial-gradient(ellipse_at_65%_120%,rgba(249,115,22,0.12),transparent_38%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="relative flex flex-col justify-between gap-7 xl:flex-row xl:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-blue-100">
              <Sparkles size={12} className="text-orange-400" />
              Campaign workspace
            </span>
            <h2 className="mt-5 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
              Turn your contact lists
              <br className="hidden sm:block" /> into organised campaigns.
            </h2>
            <p className="mt-3 max-w-xl text-xs leading-6 text-slate-300/75">
              Choose your audience, use an approved WhatsApp template, and
              review consent before sending a campaign.
            </p>
            <Link
              href="/admin/campaigns/create"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-slate-950 transition hover:bg-blue-50"
            >
              <Zap size={15} className="text-blue-600" />
              Build a campaign
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid w-full max-w-[390px] grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                <Users size={18} />
              </div>
              <p className="mt-5 text-2xl font-semibold tracking-tight">
                {formatNumber(stats.totalRecipients)}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Total recipients targeted
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-400/10 text-orange-300">
                <CalendarDays size={18} />
              </div>
              <p className="mt-5 text-2xl font-semibold tracking-tight">
                {scheduledCount}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Scheduled campaigns
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 sm:p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              All campaigns
            </h2>
            <p className="mt-1 text-[10px] text-slate-400">
              Review campaign status, audience and sending results.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 sm:w-[260px]">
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
                placeholder="Search campaigns..."
                aria-label="Search campaigns"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-[11px] outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((value) => !value)}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-3 text-[11px] font-semibold transition ${
                showFilters
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Settings2 size={14} />
              Filters
              <ChevronDown size={13} />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-slate-50/70 p-4">
            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setPage(1);
              }}
              aria-label="Filter by campaign status"
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-[11px] text-slate-600 outline-none focus:border-blue-400"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            <select
              value={segmentFilter}
              onChange={(event) => {
                setSegmentFilter(event.target.value);
                setPage(1);
              }}
              aria-label="Filter by audience segment"
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-[11px] text-slate-600 outline-none focus:border-blue-400"
            >
              <option>All segments</option>
              {SEGMENTS.map((segment) => (
                <option key={segment.value}>{segment.label}</option>
              ))}
              <option>All eligible contacts</option>
            </select>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex h-10 items-center gap-1.5 px-2 text-[10px] font-semibold text-slate-500 hover:text-blue-700"
            >
              <X size={13} />
              Clear filters
            </button>
          </div>
        )}

        {selectedList.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 bg-blue-50/70 px-4 py-3">
            <p className="text-[11px] font-semibold text-blue-900">
              {selectedList.length} campaign
              {selectedList.length !== 1 ? "s" : ""} selected
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  downloadCampaignsCsv(selectedList, "selected-campaigns.csv")
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 text-[10px] font-semibold text-blue-700"
              >
                <ArrowDownToLine size={13} />
                Export selected
              </button>
              <button
                type="button"
                onClick={() => setSelected({})}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-semibold text-slate-600"
              >
                <X size={13} />
                Clear selection
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="w-12 px-5 py-3.5">
                  <input
                    type="checkbox"
                    checked={selectedOnPage}
                    onChange={toggleAll}
                    aria-label="Select all campaigns on this page"
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
                  />
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Campaign
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Audience
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Messages sent
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Progress
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Status
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Date
                </th>
                <th className="px-5 py-3.5 text-right text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody
              className={`divide-y divide-slate-100 transition-opacity ${
                loading && campaigns.length > 0 ? "opacity-50" : ""
              }`}
            >
              {campaigns.map((campaign) => {
                const processed =
                  campaign.sentCount +
                  campaign.failedCount +
                  campaign.skippedCount;
                const totalRecipients = campaign.totalRecipients;
                const pct = (value: number) =>
                  totalRecipients > 0
                    ? `${(value / totalRecipients) * 100}%`
                    : "0%";

                const canLaunch =
                  campaign.status === "DRAFT" ||
                  campaign.status === "SCHEDULED";
                const canCancel = ["SCHEDULED", "RUNNING", "PAUSED"].includes(
                  campaign.status,
                );
                const canRetry =
                  (campaign.status === "COMPLETED" ||
                    campaign.status === "FAILED") &&
                  campaign.failedCount > 0;
                const canDelete =
                  campaign.status === "DRAFT" ||
                  campaign.status === "CANCELLED";

                return (
                  <tr
                    key={campaign.id}
                    className={`transition hover:bg-slate-50/80 ${
                      selected[campaign.id] ? "bg-blue-50/30" : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <input
                        type="checkbox"
                        checked={!!selected[campaign.id]}
                        onChange={() => toggleSelected(campaign)}
                        aria-label={`Select ${campaign.campaignName}`}
                        className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
                      />
                    </td>

                    <td className="px-3 py-4">
                      <Link
                        href={`/admin/campaigns/${campaign.id}`}
                        className="flex items-center gap-3"
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] ${
                            ICON_COLORS[campaign.id % ICON_COLORS.length]
                          }`}
                        >
                          <MessageCircle size={18} strokeWidth={1.8} />
                        </div>
                        <div className="min-w-0">
                          <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800 hover:text-blue-700">
                            {campaign.campaignName}
                          </p>
                          <p className="mt-1 max-w-[240px] truncate text-[10px] text-slate-400">
                            {OBJECTIVE_LABELS[campaign.objective] ??
                              campaign.objective}
                          </p>
                          <p className="mt-1 text-[9px] text-slate-400">
                            {campaign.template?.name ?? "—"}
                          </p>
                        </div>
                      </Link>
                    </td>

                    <td className="px-3 py-4">
                      <p className="text-[11px] font-semibold text-slate-700">
                        {totalRecipients > 0
                          ? formatNumber(totalRecipients)
                          : "—"}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {segmentLabel(campaign.audienceSegment)}
                      </p>
                    </td>

                    <td className="px-3 py-4">
                      <p className="text-[11px] font-semibold text-slate-700">
                        {formatNumber(campaign.sentCount)}
                      </p>
                      <p
                        className={`mt-1 text-[10px] ${
                          campaign.failedCount > 0
                            ? "text-rose-600"
                            : "text-slate-400"
                        }`}
                      >
                        {campaign.sentCount + campaign.failedCount === 0
                          ? "Not started"
                          : `${formatNumber(campaign.failedCount)} failed`}
                      </p>
                    </td>

                    <td className="px-3 py-4">
                      {totalRecipients > 0 ? (
                        <>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[11px] font-semibold text-slate-700">
                              {formatNumber(processed)}/
                              {formatNumber(totalRecipients)}
                            </span>
                          </div>
                          <div className="mt-2 flex h-1.5 w-28 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full bg-blue-600"
                              style={{ width: pct(campaign.sentCount) }}
                            />
                            <div
                              className="h-full bg-rose-500"
                              style={{ width: pct(campaign.failedCount) }}
                            />
                            <div
                              className="h-full bg-slate-300"
                              style={{ width: pct(campaign.skippedCount) }}
                            />
                          </div>
                        </>
                      ) : (
                        <span className="text-[10px] text-slate-400">—</span>
                      )}
                    </td>

                    <td className="px-3 py-4">
                      <CampaignStatusBadge status={campaign.status} />
                    </td>

                    <td className="whitespace-nowrap px-3 py-4 text-[10px] text-slate-500">
                      {campaignDate(campaign)}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="relative inline-flex" data-campaign-menu>
                        <button
                          type="button"
                          disabled={busyId === campaign.id}
                          onClick={() =>
                            setOpenMenu((current) =>
                              current === campaign.id ? null : campaign.id,
                            )
                          }
                          aria-label={`Actions for ${campaign.campaignName}`}
                          aria-expanded={openMenu === campaign.id}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-60"
                        >
                          {busyId === campaign.id ? (
                            <LoaderCircle size={16} className="animate-spin" />
                          ) : (
                            <Ellipsis size={18} />
                          )}
                        </button>

                        {openMenu === campaign.id && (
                          <div className="absolute right-0 top-9 z-30 w-52 rounded-xl border border-slate-200 bg-white p-1.5 text-left shadow-xl shadow-slate-900/10">
                            <Link
                              href={`/admin/campaigns/${campaign.id}`}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-slate-600 hover:bg-slate-50"
                            >
                              <Eye size={14} /> View delivery report
                            </Link>

                            {canLaunch && (
                              <button
                                type="button"
                                onClick={() => runAction(campaign, "launch")}
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-emerald-700 hover:bg-emerald-50"
                              >
                                <Play size={14} /> Launch now
                              </button>
                            )}

                            {campaign.status === "RUNNING" && (
                              <button
                                type="button"
                                onClick={() => runAction(campaign, "pause")}
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-amber-700 hover:bg-amber-50"
                              >
                                <Pause size={14} /> Pause
                              </button>
                            )}

                            {campaign.status === "PAUSED" && (
                              <button
                                type="button"
                                onClick={() => runAction(campaign, "resume")}
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-emerald-700 hover:bg-emerald-50"
                              >
                                <Play size={14} /> Resume
                              </button>
                            )}

                            {canRetry && (
                              <button
                                type="button"
                                onClick={() => runAction(campaign, "retry")}
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-blue-700 hover:bg-blue-50"
                              >
                                <RotateCcw size={14} /> Retry{" "}
                                {campaign.failedCount} failed
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => duplicate(campaign)}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-slate-600 hover:bg-slate-50"
                            >
                              <Copy size={14} /> Duplicate as draft
                            </button>

                            {canCancel && (
                              <button
                                type="button"
                                onClick={() => runAction(campaign, "cancel")}
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-rose-600 hover:bg-rose-50"
                              >
                                <X size={14} /> Cancel campaign
                              </button>
                            )}

                            {canDelete && (
                              <button
                                type="button"
                                onClick={() => remove(campaign)}
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[11px] text-rose-600 hover:bg-rose-50"
                              >
                                <Trash2 size={14} /> Delete
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {loading && campaigns.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <LoaderCircle
                      size={22}
                      className="mx-auto animate-spin text-blue-500"
                    />
                    <p className="mt-3 text-xs text-slate-400">
                      Loading campaigns...
                    </p>
                  </td>
                </tr>
              )}

              {!loading && campaigns.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <Search size={20} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-slate-800">
                      No campaigns found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try another search term, change your filters, or create a
                      new campaign.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-[10px] text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {total ? (page - 1) * PAGE_SIZE + 1 : 0}–
              {Math.min(page * PAGE_SIZE, total)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-800">
              {formatNumber(total)}
            </span>{" "}
            campaign{total !== 1 ? "s" : ""}
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={13} />
              Previous
            </button>

            {pageWindow(page, totalPages).map((pageNumber) => (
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
            ))}

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() =>
                setPage((value) => Math.min(totalPages, value + 1))
              }
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </section>

      {/* Workflow note */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users size={18} />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-800">
              01. Choose your audience
            </h3>
            <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
              Import contact lists and pick a loan category.
            </p>
          </div>
        </div>
        <div className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <FileText size={18} />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-800">
              02. Select a template
            </h3>
            <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
              Use a Meta-approved template for outbound messages.
            </p>
          </div>
        </div>
        <div className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShieldCheck size={18} />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-800">
              03. Send and monitor
            </h3>
            <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
              Only active, opted-in contacts are messaged. Watch sent and failed
              results live.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
