// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   Activity,
//   ArrowDown,
//   ArrowDownRight,
//   ArrowRight,
//   ArrowUpRight,
//   BarChart3,
//   CalendarDays,
//   CheckCircle2,
//   ChevronDown,
//   Clock3,
//   Download,
//   FileSpreadsheet,
//   Filter,
//   MessageCircle,
//   MousePointerClick,
//   RefreshCw,
//   Send,
//   ShieldCheck,
//   Sparkles,
//   Target,
//   TrendingUp,
//   Users,
//   X,
//   Eye,
//   AlertCircle,
// } from "lucide-react";

// type Period = "7 days" | "30 days" | "90 days" | "12 months";

// const reportData: Record<
//   Period,
//   {
//     sent: number;
//     delivered: number;
//     read: number;
//     replies: number;
//     contacts: number;
//     deliveryRate: number;
//     readRate: number;
//     replyRate: number;
//     campaignCount: number;
//     chart: { day: string; sent: number; replies: number }[];
//   }
// > = {
//   "7 days": {
//     sent: 2840,
//     delivered: 2698,
//     read: 2050,
//     replies: 286,
//     contacts: 412,
//     deliveryRate: 95,
//     readRate: 76,
//     replyRate: 11,
//     campaignCount: 4,
//     chart: [
//       { day: "Mon", sent: 320, replies: 32 },
//       { day: "Tue", sent: 420, replies: 46 },
//       { day: "Wed", sent: 280, replies: 28 },
//       { day: "Thu", sent: 510, replies: 61 },
//       { day: "Fri", sent: 460, replies: 44 },
//       { day: "Sat", sent: 370, replies: 39 },
//       { day: "Sun", sent: 480, replies: 36 },
//     ],
//   },
//   "30 days": {
//     sent: 12480,
//     delivered: 11856,
//     read: 9010,
//     replies: 1123,
//     contacts: 1860,
//     deliveryRate: 95,
//     readRate: 76,
//     replyRate: 9,
//     campaignCount: 12,
//     chart: [
//       { day: "Oct 1", sent: 920, replies: 82 },
//       { day: "Oct 5", sent: 1120, replies: 105 },
//       { day: "Oct 9", sent: 780, replies: 72 },
//       { day: "Oct 13", sent: 1480, replies: 134 },
//       { day: "Oct 17", sent: 1210, replies: 111 },
//       { day: "Oct 21", sent: 1620, replies: 157 },
//       { day: "Oct 25", sent: 1380, replies: 128 },
//       { day: "Oct 29", sent: 3970, replies: 334 },
//     ],
//   },
//   "90 days": {
//     sent: 34760,
//     delivered: 32972,
//     read: 25058,
//     replies: 3035,
//     contacts: 4870,
//     deliveryRate: 95,
//     readRate: 76,
//     replyRate: 9,
//     campaignCount: 34,
//     chart: [
//       { day: "Aug 1", sent: 2800, replies: 225 },
//       { day: "Aug 12", sent: 3400, replies: 280 },
//       { day: "Aug 23", sent: 3900, replies: 340 },
//       { day: "Sep 3", sent: 3200, replies: 270 },
//       { day: "Sep 14", sent: 4600, replies: 420 },
//       { day: "Sep 25", sent: 5100, replies: 450 },
//       { day: "Oct 6", sent: 5500, replies: 480 },
//       { day: "Oct 17", sent: 6260, replies: 570 },
//     ],
//   },
//   "12 months": {
//     sent: 148620,
//     delivered: 141189,
//     read: 107303,
//     replies: 13248,
//     contacts: 18560,
//     deliveryRate: 95,
//     readRate: 76,
//     replyRate: 9,
//     campaignCount: 126,
//     chart: [
//       { day: "Nov", sent: 7800, replies: 710 },
//       { day: "Dec", sent: 8900, replies: 820 },
//       { day: "Jan", sent: 9600, replies: 910 },
//       { day: "Feb", sent: 10200, replies: 940 },
//       { day: "Mar", sent: 11200, replies: 1020 },
//       { day: "Apr", sent: 10900, replies: 970 },
//       { day: "May", sent: 12800, replies: 1150 },
//       { day: "Jun", sent: 11900, replies: 1060 },
//       { day: "Jul", sent: 13500, replies: 1200 },
//       { day: "Aug", sent: 14200, replies: 1260 },
//       { day: "Sep", sent: 15100, replies: 1380 },
//       { day: "Oct", sent: 22520, replies: 1818 },
//     ],
//   },
// };

// const campaigns = [
//   {
//     name: "Personal Loan Introduction",
//     type: "Marketing",
//     sent: 4250,
//     delivered: 4068,
//     replies: 482,
//     rate: 11.9,
//     status: "Completed",
//   },
//   {
//     name: "Business Finance Outreach",
//     type: "Marketing",
//     sent: 3180,
//     delivered: 3036,
//     replies: 354,
//     rate: 11.7,
//     status: "Completed",
//   },
//   {
//     name: "Home Loan Information",
//     type: "Marketing",
//     sent: 2460,
//     delivered: 2312,
//     replies: 189,
//     rate: 8.2,
//     status: "Completed",
//   },
//   {
//     name: "Enquiry Received",
//     type: "Utility",
//     sent: 1590,
//     delivered: 1530,
//     replies: 98,
//     rate: 6.4,
//     status: "Completed",
//   },
// ];

// const templates = [
//   { name: "Personal Loan Introduction", sent: 4250, delivery: 96, replies: 482 },
//   { name: "Business Finance Outreach", sent: 3180, delivery: 95, replies: 354 },
//   { name: "Home Loan Information", sent: 2460, delivery: 94, replies: 189 },
//   { name: "Enquiry Received", sent: 1590, delivery: 96, replies: 98 },
// ];

// const money = (value: number) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(value);

// const number = (value: number) => new Intl.NumberFormat("en-IN").format(value);

// function formatDate(date: Date) {
//   return date.toISOString().slice(0, 10);
// }

// function downloadCsv(filename: string, rows: (string | number)[][]) {
//   const content = rows
//     .map((row) =>
//       row
//         .map((value) => `"${String(value).replace(/"/g, '""')}"`)
//         .join(",")
//     )
//     .join("\r\n");

//   const blob = new Blob(["\uFEFF" + content], {
//     type: "text/csv;charset=utf-8;",
//   });
//   const url = URL.createObjectURL(blob);
//   const anchor = document.createElement("a");
//   anchor.href = url;
//   anchor.download = filename;
//   anchor.click();
//   URL.revokeObjectURL(url);
// }

// function StatCard({
//   title,
//   value,
//   change,
//   description,
//   icon: Icon,
//   tone,
// }: {
//   title: string;
//   value: string;
//   change: string;
//   description: string;
//   icon: typeof Send;
//   tone: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <p className="text-sm font-medium text-slate-500">{title}</p>
//           <p className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
//             {value}
//           </p>
//         </div>
//         <div
//           className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}
//         >
//           <Icon size={20} />
//         </div>
//       </div>
//       <div className="mt-4 flex flex-wrap items-center gap-2">
//         <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
//           <ArrowUpRight size={13} />
//           {change}
//         </span>
//         <span className="text-xs text-slate-400">{description}</span>
//       </div>
//     </div>
//   );
// }

// function HorizontalMetric({
//   label,
//   value,
//   total,
//   color,
//   subtitle,
// }: {
//   label: string;
//   value: string;
//   total: number;
//   color: string;
//   subtitle: string;
// }) {
//   return (
//     <div>
//       <div className="mb-2 flex items-center justify-between gap-3">
//         <span className="text-sm font-medium text-slate-700">{label}</span>
//         <span className="text-sm font-bold text-slate-900">{value}</span>
//       </div>
//       <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
//         <div
//           className={`h-full rounded-full ${color}`}
//           style={{ width: `${Math.min(100, Math.max(0, total))}%` }}
//         />
//       </div>
//       <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
//     </div>
//   );
// }

// export default function ReportsPage() {
//   const [period, setPeriod] = useState<Period>("30 days");
//   const [campaignFilter, setCampaignFilter] = useState("All campaigns");
//   const [categoryFilter, setCategoryFilter] = useState("All categories");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [showFilters, setShowFilters] = useState(false);
//   const [showExport, setShowExport] = useState(false);
//   const [notice, setNotice] = useState("");

//   const data = reportData[period];

//   const filteredCampaigns = useMemo(
//     () =>
//       campaigns.filter((campaign) => {
//         const matchesName =
//           campaignFilter === "All campaigns" ||
//           campaign.name === campaignFilter;
//         const matchesCategory =
//           categoryFilter === "All categories" ||
//           campaign.type === categoryFilter;
//         return matchesName && matchesCategory;
//       }),
//     [campaignFilter, categoryFilter]
//   );

//   const chartMax = Math.max(...data.chart.map((item) => item.sent), 1);

//   function exportCampaigns() {
//     downloadCsv("aarya-loans-campaign-report.csv", [
//       [
//         "Campaign",
//         "Category",
//         "Messages Sent",
//         "Delivered",
//         "Replies",
//         "Reply Rate %",
//         "Status",
//       ],
//       ...filteredCampaigns.map((campaign) => [
//         campaign.name,
//         campaign.type,
//         campaign.sent,
//         campaign.delivered,
//         campaign.replies,
//         campaign.rate,
//         campaign.status,
//       ]),
//     ]);
//     setShowExport(false);
//     setNotice("Campaign report exported. The file contains demo data.");
//   }

//   function exportSummary() {
//     downloadCsv("aarya-loans-report-summary.csv", [
//       ["Metric", "Value", "Period"],
//       ["Messages sent", data.sent, period],
//       ["Delivered", data.delivered, period],
//       ["Read", data.read, period],
//       ["Replies", data.replies, period],
//       ["New contacts", data.contacts, period],
//       ["Delivery rate %", data.deliveryRate, period],
//       ["Read rate %", data.readRate, period],
//       ["Reply rate %", data.replyRate, period],
//       ["Campaigns", data.campaignCount, period],
//     ]);
//     setShowExport(false);
//     setNotice("Summary exported. The file contains demo data.");
//   }

//   function resetFilters() {
//     setPeriod("30 days");
//     setCampaignFilter("All campaigns");
//     setCategoryFilter("All categories");
//     setStartDate("");
//     setEndDate("");
//     setNotice("Filters reset to the 30-day demo view.");
//   }

//   return (
//     <div className="min-h-screen bg-[#f6f8fc] text-slate-900">
//       <div className="mx-auto max-w-[1600px] py-6 lg:py-8">
//         {/* Header */}
//         <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
//           <div>
//             <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
//               <Sparkles size={13} />
//               Business intelligence
//             </div>
//             <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
//               Reports & analytics
//             </h1>
//             <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
//               Understand campaign delivery, customer engagement, and messaging
//               performance across your Aarya Loans CRM.
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
//             <button
//               onClick={() => {
//                 resetFilters();
//               }}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
//             >
//               <RefreshCw size={15} />
//               Reset
//             </button>
//             <div className="relative">
//               <button
//                 onClick={() => setShowExport((current) => !current)}
//                 className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
//               >
//                 <Download size={16} />
//                 Export report
//                 <ChevronDown size={15} />
//               </button>
//               {showExport && (
//                 <div className="absolute right-0 top-14 z-30 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
//                   <button
//                     onClick={exportSummary}
//                     className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50"
//                   >
//                     <FileSpreadsheet
//                       size={18}
//                       className="mt-0.5 text-emerald-600"
//                     />
//                     <span>
//                       <span className="block text-sm font-semibold text-slate-800">
//                         Summary report
//                       </span>
//                       <span className="mt-1 block text-xs text-slate-500">
//                         Export key metrics to CSV
//                       </span>
//                     </span>
//                   </button>
//                   <button
//                     onClick={exportCampaigns}
//                     className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50"
//                   >
//                     <BarChart3
//                       size={18}
//                       className="mt-0.5 text-blue-600"
//                     />
//                     <span>
//                       <span className="block text-sm font-semibold text-slate-800">
//                         Campaign breakdown
//                       </span>
//                       <span className="mt-1 block text-xs text-slate-500">
//                         Export campaign-level metrics
//                       </span>
//                     </span>
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {notice && (
//           <div className="mb-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
//             <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
//             <span>{notice}</span>
//             <button
//               onClick={() => setNotice("")}
//               className="ml-auto"
//               aria-label="Dismiss notice"
//             >
//               <X size={16} />
//             </button>
//           </div>
//         )}

//         {/* Demo data banner */}
//         <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5">
//           <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-700" />
//           <div>
//             <p className="text-sm font-bold text-amber-900">
//               Illustrative analytics
//             </p>
//             <p className="mt-1 text-xs leading-5 text-amber-800">
//               These numbers and charts are sample data for the UI. Connect your
//               database and Meta WhatsApp Cloud API webhooks to show actual
//               campaign and delivery results.
//             </p>
//           </div>
//         </div>

//         {/* Dark analytics hero */}
//         <section className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1735] via-[#102755] to-[#174a92] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8">
//           <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/10" />
//           <div className="pointer-events-none absolute right-16 top-10 h-44 w-44 rounded-full border border-white/10" />
//           <div className="pointer-events-none absolute bottom-[-90px] right-[30%] h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-7 xl:flex-row xl:items-center">
//             <div>
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
//                 <Activity size={14} />
//                 Performance overview
//               </div>
//               <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
//                 Your messaging at a glance
//               </h2>
//               <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
//                 Track the journey from sent messages to delivered messages,
//                 reads, and customer replies.
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               {(["7 days", "30 days", "90 days", "12 months"] as Period[]).map(
//                 (item) => (
//                   <button
//                     key={item}
//                     onClick={() => setPeriod(item)}
//                     className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
//                       period === item
//                         ? "bg-white text-slate-900 shadow-sm"
//                         : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
//                     }`}
//                   >
//                     {item}
//                   </button>
//                 )
//               )}
//             </div>
//           </div>

//           <div className="relative mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
//             {[
//               {
//                 label: "Messages sent",
//                 value: number(data.sent),
//                 icon: Send,
//               },
//               {
//                 label: "Delivered",
//                 value: number(data.delivered),
//                 icon: CheckCircle2,
//               },
//               {
//                 label: "Messages read",
//                 value: number(data.read),
//                 icon: Eye,
//               },
//               {
//                 label: "Customer replies",
//                 value: number(data.replies),
//                 icon: MessageCircle,
//               },
//             ].map((item) => {
//               const Icon = item.icon;
//               return (
//                 <div
//                   key={item.label}
//                   className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur sm:p-5"
//                 >
//                   <div className="flex items-center justify-between gap-2">
//                     <span className="text-xs text-blue-100/75">
//                       {item.label}
//                     </span>
//                     <Icon size={16} className="text-blue-200" />
//                   </div>
//                   <p className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
//                     {item.value}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* KPI cards */}
//         <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <StatCard
//             title="Delivery rate"
//             value={`${data.deliveryRate}%`}
//             change="+2.4%"
//             description="vs previous period"
//             icon={CheckCircle2}
//             tone="bg-emerald-50 text-emerald-600"
//           />
//           <StatCard
//             title="Read rate"
//             value={`${data.readRate}%`}
//             change="+1.8%"
//             description="vs previous period"
//             icon={Eye}
//             tone="bg-blue-50 text-blue-600"
//           />
//           <StatCard
//             title="Reply rate"
//             value={`${data.replyRate}%`}
//             change="+0.9%"
//             description="vs previous period"
//             icon={MessageCircle}
//             tone="bg-violet-50 text-violet-600"
//           />
//           <StatCard
//             title="New contacts"
//             value={number(data.contacts)}
//             change="+12.6%"
//             description="sample trend"
//             icon={Users}
//             tone="bg-amber-50 text-amber-600"
//           />
//         </div>

//         {/* Main analytics row */}
//         <div className="mb-7 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(330px,0.8fr)]">
//           {/* Activity chart */}
//           <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
//               <div>
//                 <h2 className="text-lg font-bold text-slate-950">
//                   Messaging activity
//                 </h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Sent messages and replies · {period}
//                 </p>
//               </div>
//               <div className="flex flex-wrap items-center gap-4">
//                 <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
//                   <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
//                   Messages sent
//                 </span>
//                 <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
//                   <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
//                   Replies
//                 </span>
//               </div>
//             </div>

//             <div className="mt-7">
//               <div className="flex h-[250px] items-end gap-2 sm:gap-4">
//                 {data.chart.map((item, index) => {
//                   const height = (item.sent / chartMax) * 100;
//                   const replyHeight = Math.max(
//                     4,
//                     (item.replies / chartMax) * 100
//                   );

//                   return (
//                     <div
//                       key={`${item.day}-${index}`}
//                       className="group flex h-full min-w-0 flex-1 flex-col justify-end"
//                     >
//                       <div className="relative flex h-full items-end justify-center gap-1">
//                         <div
//                           title={`${item.day}: ${number(item.sent)} sent`}
//                           className="relative w-full max-w-8 rounded-t-lg bg-blue-600 transition duration-300 group-hover:bg-blue-500"
//                           style={{ height: `${height}%`, minHeight: "4px" }}
//                         >
//                           <div className="pointer-events-none absolute -top-9 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1.5 text-[10px] font-semibold text-white shadow-lg group-hover:block">
//                             {number(item.sent)} sent
//                           </div>
//                         </div>
//                         <div
//                           title={`${item.day}: ${number(item.replies)} replies`}
//                           className="w-full max-w-5 rounded-t-lg bg-emerald-400 transition duration-300 group-hover:bg-emerald-500"
//                           style={{
//                             height: `${replyHeight}%`,
//                             minHeight: "4px",
//                           }}
//                         />
//                       </div>
//                       <p className="mt-3 truncate text-center text-[10px] font-medium text-slate-400 sm:text-xs">
//                         {item.day}
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>

//               <div className="mt-5 border-t border-slate-100 pt-4">
//                 <div className="flex items-center justify-between gap-3">
//                   <div>
//                     <p className="text-xs text-slate-400">
//                       Total messages in selected period
//                     </p>
//                     <p className="mt-1 text-lg font-bold text-slate-900">
//                       {number(data.sent)}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-xs text-slate-400">Total replies</p>
//                     <p className="mt-1 text-lg font-bold text-emerald-600">
//                       {number(data.replies)}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Delivery funnel */}
//           <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//             <div>
//               <h2 className="text-lg font-bold text-slate-950">
//                 Delivery funnel
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Message progression for {period}
//               </p>
//             </div>

//             <div className="mt-7 space-y-6">
//               <HorizontalMetric
//                 label="Sent"
//                 value={number(data.sent)}
//                 total={100}
//                 color="bg-blue-600"
//                 subtitle="Messages submitted for delivery"
//               />
//               <HorizontalMetric
//                 label="Delivered"
//                 value={number(data.delivered)}
//                 total={(data.delivered / Math.max(data.sent, 1)) * 100}
//                 color="bg-cyan-500"
//                 subtitle={`${data.deliveryRate}% of sent messages`}
//               />
//               <HorizontalMetric
//                 label="Read"
//                 value={number(data.read)}
//                 total={(data.read / Math.max(data.sent, 1)) * 100}
//                 color="bg-violet-500"
//                 subtitle={`${data.readRate}% of delivered messages (sample)` }
//               />
//               <HorizontalMetric
//                 label="Replies"
//                 value={number(data.replies)}
//                 total={(data.replies / Math.max(data.sent, 1)) * 100}
//                 color="bg-emerald-500"
//                 subtitle={`${data.replyRate}% reply rate (sample)`}
//               />
//             </div>

//             <div className="mt-7 rounded-2xl bg-slate-50 p-4">
//               <div className="flex items-start gap-3">
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
//                   <Target size={17} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-800">
//                     Improve engagement
//                   </p>
//                   <p className="mt-1 text-xs leading-5 text-slate-500">
//                     Compare delivery and reply rates across campaigns before
//                     adjusting your messaging strategy.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>

//         {/* Campaign report */}
//         <section className="mb-7 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
//           <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
//             <div>
//               <h2 className="text-lg font-bold text-slate-950">
//                 Campaign performance
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Compare delivery and engagement by campaign.
//               </p>
//             </div>
//             <div className="flex flex-wrap items-center gap-2">
//               <div className="relative">
//                 <select
//                   value={campaignFilter}
//                   onChange={(e) => setCampaignFilter(e.target.value)}
//                   className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-xs font-medium text-slate-600 outline-none focus:border-blue-500"
//                 >
//                   <option>All campaigns</option>
//                   {campaigns.map((campaign) => (
//                     <option key={campaign.name}>{campaign.name}</option>
//                   ))}
//                 </select>
//                 <ChevronDown
//                   size={14}
//                   className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//               </div>
//               <div className="relative">
//                 <select
//                   value={categoryFilter}
//                   onChange={(e) => setCategoryFilter(e.target.value)}
//                   className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-xs font-medium text-slate-600 outline-none focus:border-blue-500"
//                 >
//                   <option>All categories</option>
//                   <option>Marketing</option>
//                   <option>Utility</option>
//                 </select>
//                 <ChevronDown
//                   size={14}
//                   className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//               </div>
//               <button
//                 onClick={exportCampaigns}
//                 className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 <Download size={14} />
//                 CSV
//               </button>
//             </div>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[760px] text-left">
//               <thead>
//                 <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400">
//                   <th className="px-5 py-4">Campaign</th>
//                   <th className="px-4 py-4">Sent</th>
//                   <th className="px-4 py-4">Delivered</th>
//                   <th className="px-4 py-4">Replies</th>
//                   <th className="px-4 py-4">Reply rate</th>
//                   <th className="px-5 py-4">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100">
//                 {filteredCampaigns.map((campaign) => (
//                   <tr
//                     key={campaign.name}
//                     className="transition hover:bg-slate-50/80"
//                   >
//                     <td className="px-5 py-4">
//                       <div className="flex items-center gap-3">
//                         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                           <MessageCircle size={18} />
//                         </div>
//                         <div>
//                           <p className="text-sm font-bold text-slate-900">
//                             {campaign.name}
//                           </p>
//                           <p className="mt-1 text-xs text-slate-400">
//                             {campaign.type}
//                           </p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-4 py-4 text-sm font-semibold text-slate-700">
//                       {number(campaign.sent)}
//                     </td>
//                     <td className="px-4 py-4">
//                       <p className="text-sm font-semibold text-slate-700">
//                         {number(campaign.delivered)}
//                       </p>
//                       <p className="mt-1 text-[10px] text-emerald-600">
//                         {Math.round(
//                           (campaign.delivered / campaign.sent) * 100
//                         )}
//                         % delivered
//                       </p>
//                     </td>
//                     <td className="px-4 py-4 text-sm font-semibold text-slate-700">
//                       {number(campaign.replies)}
//                     </td>
//                     <td className="px-4 py-4">
//                       <div className="flex items-center gap-2">
//                         <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
//                           <div
//                             className="h-full rounded-full bg-emerald-500"
//                             style={{ width: `${campaign.rate * 5}%` }}
//                           />
//                         </div>
//                         <span className="text-xs font-bold text-slate-700">
//                           {campaign.rate}%
//                         </span>
//                       </div>
//                     </td>
//                     <td className="px-5 py-4">
//                       <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
//                         <CheckCircle2 size={12} />
//                         {campaign.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {filteredCampaigns.length === 0 && (
//               <div className="p-10 text-center text-sm text-slate-500">
//                 No campaigns match the selected filters.
//               </div>
//             )}
//           </div>

//           <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
//             <span>
//               Showing {filteredCampaigns.length} campaign
//               {filteredCampaigns.length === 1 ? "" : "s"}
//             </span>
//             <Link
//               href="/admin/campaigns"
//               className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-800"
//             >
//               Manage campaigns <ArrowRight size={14} />
//             </Link>
//           </div>
//         </section>

//         {/* Template performance + contact insights */}
//         <div className="mb-7 grid grid-cols-1 gap-6 xl:grid-cols-2">
//           <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//             <div className="flex items-start justify-between gap-3">
//               <div>
//                 <h2 className="text-lg font-bold text-slate-950">
//                   Template performance
//                 </h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Compare templates by delivery and replies.
//                 </p>
//               </div>
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
//                 <FileSpreadsheet size={19} />
//               </div>
//             </div>

//             <div className="mt-6 space-y-5">
//               {templates.map((template, index) => (
//                 <div key={template.name}>
//                   <div className="mb-2 flex items-start justify-between gap-3">
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold text-slate-800">
//                         {template.name}
//                       </p>
//                       <p className="mt-1 text-xs text-slate-400">
//                         {number(template.sent)} sent
//                       </p>
//                     </div>
//                     <div className="shrink-0 text-right">
//                       <p className="text-sm font-bold text-slate-900">
//                         {template.delivery}%
//                       </p>
//                       <p className="mt-1 text-xs text-slate-400">
//                         delivery
//                       </p>
//                     </div>
//                   </div>
//                   <div className="h-2 overflow-hidden rounded-full bg-slate-100">
//                     <div
//                       className={`h-full rounded-full ${
//                         index === 0
//                           ? "bg-blue-600"
//                           : index === 1
//                             ? "bg-violet-500"
//                             : index === 2
//                               ? "bg-cyan-500"
//                               : "bg-emerald-500"
//                       }`}
//                       style={{ width: `${template.delivery}%` }}
//                     />
//                   </div>
//                   <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
//                     <span>{number(template.replies)} replies</span>
//                     <span>
//                       {((template.replies / template.sent) * 100).toFixed(1)}%
//                       reply rate
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <Link
//               href="/admin/templates"
//               className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
//             >
//               View message templates <ArrowRight size={15} />
//             </Link>
//           </section>

//           <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//             <div className="flex items-start justify-between gap-3">
//               <div>
//                 <h2 className="text-lg font-bold text-slate-950">
//                   Audience insights
//                 </h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Contact growth and engagement indicators.
//                 </p>
//               </div>
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
//                 <Users size={19} />
//               </div>
//             </div>

//             <div className="mt-6 grid grid-cols-2 gap-3">
//               <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
//                 <p className="text-xs text-slate-500">New contacts</p>
//                 <p className="mt-2 text-2xl font-bold text-slate-950">
//                   {number(data.contacts)}
//                 </p>
//                 <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-600">
//                   <TrendingUp size={13} />
//                   Sample growth
//                 </p>
//               </div>
//               <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
//                 <p className="text-xs text-slate-500">Campaigns</p>
//                 <p className="mt-2 text-2xl font-bold text-slate-950">
//                   {number(data.campaignCount)}
//                 </p>
//                 <p className="mt-2 text-xs text-slate-400">
//                   In selected period
//                 </p>
//               </div>
//             </div>

//             <div className="mt-5 rounded-2xl border border-slate-200 p-4">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                   <MousePointerClick size={18} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-800">
//                     Engagement opportunity
//                   </p>
//                   <p className="mt-1 text-xs leading-5 text-slate-500">
//                     Review campaigns with lower reply rates and test clearer
//                     calls to action with opted-in audiences.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <Link
//               href="/admin/contacts"
//               className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
//             >
//               View contacts <ArrowRight size={15} />
//             </Link>
//           </section>
//         </div>

//         {/* Date range */}
//         <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
//           <button
//             onClick={() => setShowFilters((current) => !current)}
//             className="flex w-full items-center justify-between gap-4 text-left"
//           >
//             <div className="flex items-center gap-3">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
//                 <CalendarDays size={18} />
//               </div>
//               <div>
//                 <h2 className="text-sm font-bold text-slate-900">
//                   Custom date range
//                 </h2>
//                 <p className="mt-1 text-xs text-slate-500">
//                   Set reporting dates for a future connected analytics backend.
//                 </p>
//               </div>
//             </div>
//             <ChevronDown
//               size={18}
//               className={`text-slate-400 transition ${
//                 showFilters ? "rotate-180" : ""
//               }`}
//             />
//           </button>

//           {showFilters && (
//             <div className="mt-5 border-t border-slate-100 pt-5">
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
//                 <div>
//                   <label
//                     htmlFor="startDate"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Start date
//                   </label>
//                   <input
//                     id="startDate"
//                     type="date"
//                     value={startDate}
//                     max={endDate || undefined}
//                     onChange={(e) => setStartDate(e.target.value)}
//                     className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     htmlFor="endDate"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     End date
//                   </label>
//                   <input
//                     id="endDate"
//                     type="date"
//                     value={endDate}
//                     min={startDate || undefined}
//                     onChange={(e) => setEndDate(e.target.value)}
//                     className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500"
//                   />
//                 </div>
//                 <button
//                   onClick={() => {
//                     if (!startDate || !endDate) {
//                       setNotice("Choose both dates to set a custom date range.");
//                       return;
//                     }
//                     if (startDate > endDate) {
//                       setNotice("The start date must be before the end date.");
//                       return;
//                     }
//                     setNotice(
//                       `Custom range selected: ${startDate} to ${endDate}. Connect your reporting API to calculate real metrics for this range.`
//                     );
//                   }}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
//                 >
//                   Apply range <ArrowRight size={15} />
//                 </button>
//               </div>
//               <p className="mt-3 text-xs text-slate-400">
//                 Custom dates currently display a confirmation only; the sample
//                 data above is not recalculated for custom ranges.
//               </p>
//             </div>
//           )}
//         </section>

//         {/* Footer */}
//         <div className="mt-7 flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row sm:items-center">
//           <p>Aarya Loans CRM · Reports & analytics</p>
//           <p className="flex items-center gap-2">
//             <Clock3 size={13} />
//             Demo report interface · Live metrics not connected
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Download,
  FileSpreadsheet,
  LoaderCircle,
  MessageCircle,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";

import { api } from "@/lib/api-client";
import { CampaignStatusBadge } from "@/components/campaign-status-badge";
import {
  OBJECTIVE_LABELS,
  explainError,
  formatNumber,
  segmentLabel,
  type CampaignStatusApi,
} from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type PeriodKey = "7d" | "30d" | "90d" | "12m" | "custom";

type Totals = {
  sent: number;
  failed: number;
  skipped: number;
  attempted: number;
  successRate: number | null;
  campaigns: number;
  contactsAdded: number;
};

type ReportCampaign = {
  id: number;
  campaignName: string;
  objective: string;
  audienceSegment: string | null;
  status: CampaignStatusApi;
  totalRecipients: number;
  sentCount: number;
  failedCount: number;
  skippedCount: number;
  startedAt: string | null;
  templateName: string;
};

type ReportData = {
  range: {
    from: string;
    to: string;
    days: number;
    granularity: "day" | "week" | "month";
  };
  totals: Totals;
  previous: Totals;
  chart: { label: string; sent: number; failed: number }[];
  campaigns: ReportCampaign[];
  templates: {
    id: number;
    name: string;
    language: string;
    campaigns: number;
    sent: number;
    failed: number;
    recipients: number;
  }[];
  failureReasons: { code: string; count: number; message: string | null }[];
  contacts: {
    total: number;
    optedIn: number;
    optedOut: number;
    unknown: number;
    bySegment: { segment: string; count: number }[];
  };
  generatedAt: string;
};

const PERIOD_OPTIONS: { key: Exclude<PeriodKey, "custom">; label: string }[] = [
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "90d", label: "90 days" },
  { key: "12m", label: "12 months" },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function formatDay(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function successLabel(rate: number | null) {
  return rate === null ? "—" : `${rate}%`;
}

type Change = { text: string; tone: "up" | "down" | "flat" };

function percentChange(current: number, previous: number): Change {
  if (previous === 0) {
    return current === 0
      ? { text: "No change", tone: "flat" }
      : { text: "New", tone: "up" };
  }

  const value = ((current - previous) / previous) * 100;
  if (Math.abs(value) < 0.05) return { text: "No change", tone: "flat" };

  return {
    text: `${value > 0 ? "+" : ""}${value.toFixed(1)}%`,
    tone: value > 0 ? "up" : "down",
  };
}

function pointsChange(current: number | null, previous: number | null): Change {
  if (current === null || previous === null) {
    return { text: "—", tone: "flat" };
  }

  const value = current - previous;
  if (Math.abs(value) < 0.05) return { text: "No change", tone: "flat" };

  return {
    text: `${value > 0 ? "+" : ""}${value.toFixed(1)} pts`,
    tone: value > 0 ? "up" : "down",
  };
}

function downloadCsv(filename: string, rows: (string | number)[][]) {
  const content = rows
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\r\n");

  const blob = new Blob(["\uFEFF" + content], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  tone,
}: {
  title: string;
  value: string;
  change: Change;
  description: string;
  icon: typeof Send;
  tone: string;
}) {
  const badge =
    change.tone === "up"
      ? "bg-emerald-50 text-emerald-700"
      : change.tone === "down"
        ? "bg-rose-50 text-rose-700"
        : "bg-slate-100 text-slate-500";

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            {value}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}
        >
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${badge}`}
        >
          {change.tone === "up" && <ArrowUpRight size={13} />}
          {change.tone === "down" && (
            <ArrowUpRight size={13} className="rotate-90" />
          )}
          {change.text}
        </span>
        <span className="text-xs text-slate-400">{description}</span>
      </div>
    </div>
  );
}

function HorizontalMetric({
  label,
  value,
  percent,
  color,
  subtitle,
}: {
  label: string;
  value: string;
  percent: number;
  color: string;
  subtitle: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className="text-sm font-bold text-slate-900">{value}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ReportsPage() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [period, setPeriod] = useState<PeriodKey>("30d");
  const [applied, setApplied] = useState<{ from: string; to: string } | null>(
    null,
  );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [campaignFilter, setCampaignFilter] = useState("All campaigns");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [showRange, setShowRange] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [notice, setNotice] = useState("");

  const requestId = useRef(0);

  /* ---------------------------- data loading ---------------------------- */

  useEffect(() => {
    const id = ++requestId.current;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const query =
          period === "custom" && applied
            ? `from=${applied.from}&to=${applied.to}`
            : `period=${period === "custom" ? "30d" : period}`;

        const res = await api<ReportData>(`/api/reports?${query}`);

        if (id !== requestId.current) return;
        setData(res);
      } catch (err) {
        if (id !== requestId.current) return;
        setError(
          err instanceof Error ? err.message : "Unable to load the report.",
        );
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    }

    load();
  }, [period, applied, reloadKey]);

  /* ------------------------------ derived ------------------------------- */

  const campaigns = data?.campaigns ?? [];

  const filteredCampaigns = useMemo(
    () =>
      campaigns.filter((campaign) => {
        const matchesName =
          campaignFilter === "All campaigns" ||
          campaign.campaignName === campaignFilter;
        const matchesStatus =
          statusFilter === "All statuses" || campaign.status === statusFilter;
        return matchesName && matchesStatus;
      }),
    [campaigns, campaignFilter, statusFilter],
  );

  const campaignNames = useMemo(
    () => Array.from(new Set(campaigns.map((c) => c.campaignName))),
    [campaigns],
  );

  const chartMax = Math.max(
    ...(data?.chart ?? []).map((item) => Math.max(item.sent, item.failed)),
    1,
  );
  const labelStep = Math.max(1, Math.ceil((data?.chart.length ?? 1) / 10));

  const periodLabel = data
    ? `${formatDay(data.range.from)} – ${formatDay(data.range.to)}`
    : "";

  /* ------------------------------- actions ------------------------------ */

  function resetFilters() {
    setPeriod("30d");
    setApplied(null);
    setStartDate("");
    setEndDate("");
    setCampaignFilter("All campaigns");
    setStatusFilter("All statuses");
    setNotice("");
  }

  function applyRange() {
    if (!startDate || !endDate) {
      setNotice("Choose both dates to set a custom date range.");
      return;
    }

    if (startDate > endDate) {
      setNotice("The start date must be before the end date.");
      return;
    }

    setNotice("");
    setApplied({ from: startDate, to: endDate });
    setPeriod("custom");
  }

  function exportSummary() {
    if (!data) return;

    const { totals } = data;

    downloadCsv("aarya-loans-report-summary.csv", [
      ["Metric", "Value", "Period"],
      ["Messages sent", totals.sent, periodLabel],
      ["Messages failed", totals.failed, periodLabel],
      ["Skipped (not eligible)", totals.skipped, periodLabel],
      ["Success rate %", totals.successRate ?? "", periodLabel],
      ["Campaigns created", totals.campaigns, periodLabel],
      ["New contacts", totals.contactsAdded, periodLabel],
    ]);

    setShowExport(false);
  }

  function exportCampaigns() {
    downloadCsv("aarya-loans-campaign-report.csv", [
      [
        "Campaign",
        "Objective",
        "Audience",
        "Template",
        "Status",
        "Recipients",
        "Sent",
        "Failed",
        "Skipped",
        "Success rate %",
      ],
      ...filteredCampaigns.map((c) => {
        const attempted = c.sentCount + c.failedCount;
        return [
          c.campaignName,
          OBJECTIVE_LABELS[c.objective] ?? c.objective,
          segmentLabel(c.audienceSegment),
          c.templateName,
          c.status,
          c.totalRecipients,
          c.sentCount,
          c.failedCount,
          c.skippedCount,
          attempted > 0 ? ((c.sentCount / attempted) * 100).toFixed(1) : "",
        ];
      }),
    ]);

    setShowExport(false);
  }

  /* -------------------------------- render ------------------------------ */

  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        {error ? (
          <div className="max-w-md text-center">
            <AlertCircle size={26} className="mx-auto text-rose-500" />
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Unable to load the report
            </p>
            <p className="mt-1 text-xs text-slate-500">{error}</p>
            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <RefreshCw size={15} /> Try again
            </button>
          </div>
        ) : (
          <div className="text-center">
            <LoaderCircle
              size={24}
              className="mx-auto animate-spin text-blue-500"
            />
            <p className="mt-3 text-xs text-slate-400">
              Building your report...
            </p>
          </div>
        )}
      </div>
    );
  }

  const { totals, previous, contacts } = data;
  const processed = totals.sent + totals.failed + totals.skipped;
  const pctOfProcessed = (value: number) =>
    processed > 0 ? (value / processed) * 100 : 0;

  const consentTotal = Math.max(contacts.total, 1);

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-slate-900">
      <div className="mx-auto max-w-[1600px] py-6 lg:py-8">
        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Sparkles size={13} />
              Business intelligence
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Reports & analytics
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              Real results from your WhatsApp campaigns: messages sent, failures
              and audience growth.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {periodLabel} · updated{" "}
              {new Date(data.generatedAt).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Reset
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowExport((current) => !current)}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                <Download size={16} />
                Export report
                <ChevronDown size={15} />
              </button>
              {showExport && (
                <div className="absolute right-0 top-14 z-30 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                  <button
                    type="button"
                    onClick={exportSummary}
                    className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50"
                  >
                    <FileSpreadsheet
                      size={18}
                      className="mt-0.5 text-emerald-600"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-slate-800">
                        Summary report
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        Export key metrics to CSV
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={exportCampaigns}
                    className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50"
                  >
                    <BarChart3 size={18} className="mt-0.5 text-blue-600" />
                    <span>
                      <span className="block text-sm font-semibold text-slate-800">
                        Campaign breakdown
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        Export campaign-level results
                      </span>
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {(notice || error) && (
          <div
            className={`mb-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
              error
                ? "border-red-100 bg-red-50 text-red-800"
                : "border-blue-100 bg-blue-50 text-blue-800"
            }`}
          >
            {error ? (
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
            ) : (
              <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
            )}
            <span>{error || notice}</span>
            <button
              type="button"
              onClick={() => {
                setNotice("");
                setError("");
              }}
              className="ml-auto"
              aria-label="Dismiss notice"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* How the numbers work */}
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3.5">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-blue-700" />
          <div>
            <p className="text-sm font-bold text-blue-950">
              How these numbers work
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-900/75">
              “Sent” means WhatsApp accepted the message. “Failed” means
              WhatsApp rejected it. “Skipped” contacts were not eligible (no
              consent or inactive). Delivered, read and reply counts are not
              tracked. Dates use India time.
            </p>
          </div>
        </div>

        <div className={`transition-opacity ${loading ? "opacity-60" : ""}`}>
          {/* Dark analytics hero */}
          <section className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1735] via-[#102755] to-[#174a92] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8">
            <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute right-16 top-10 h-44 w-44 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute bottom-[-90px] right-[30%] h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative flex flex-col justify-between gap-7 xl:flex-row xl:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
                  <Activity size={14} />
                  Performance overview
                </div>
                <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                  Your messaging at a glance
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
                  Track how many messages WhatsApp accepted, how many failed,
                  and how many contacts were skipped.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {PERIOD_OPTIONS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setPeriod(item.key)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      period === item.key
                        ? "bg-white text-slate-900 shadow-sm"
                        : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                {period === "custom" && (
                  <span className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm">
                    Custom
                  </span>
                )}
              </div>
            </div>

            <div className="relative mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                {
                  label: "Messages sent",
                  value: formatNumber(totals.sent),
                  icon: Send,
                },
                {
                  label: "Failed",
                  value: formatNumber(totals.failed),
                  icon: AlertCircle,
                },
                {
                  label: "Success rate",
                  value: successLabel(totals.successRate),
                  icon: CheckCircle2,
                },
                {
                  label: "Skipped (not eligible)",
                  value: formatNumber(totals.skipped),
                  icon: Users,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-blue-100/75">
                        {item.label}
                      </span>
                      <Icon size={16} className="text-blue-200" />
                    </div>
                    <p className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* KPI cards */}
          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Success rate"
              value={successLabel(totals.successRate)}
              change={pointsChange(totals.successRate, previous.successRate)}
              description="vs previous period"
              icon={CheckCircle2}
              tone="bg-emerald-50 text-emerald-600"
            />
            <StatCard
              title="Messages sent"
              value={formatNumber(totals.sent)}
              change={percentChange(totals.sent, previous.sent)}
              description="vs previous period"
              icon={Send}
              tone="bg-blue-50 text-blue-600"
            />
            <StatCard
              title="New contacts"
              value={formatNumber(totals.contactsAdded)}
              change={percentChange(
                totals.contactsAdded,
                previous.contactsAdded,
              )}
              description="vs previous period"
              icon={Users}
              tone="bg-amber-50 text-amber-600"
            />
            <StatCard
              title="Campaigns created"
              value={formatNumber(totals.campaigns)}
              change={percentChange(totals.campaigns, previous.campaigns)}
              description="vs previous period"
              icon={MessageCircle}
              tone="bg-violet-50 text-violet-600"
            />
          </div>

          {/* Main analytics row */}
          <div className="mb-7 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(330px,0.8fr)]">
            {/* Activity chart */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">
                    Messaging activity
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Sent and failed messages per{" "}
                    {data.range.granularity === "day"
                      ? "day"
                      : data.range.granularity === "week"
                        ? "week"
                        : "month"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    Sent
                  </span>
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    Failed
                  </span>
                </div>
              </div>

              <div className="mt-7">
                {totals.sent + totals.failed === 0 ? (
                  <div className="flex h-[250px] flex-col items-center justify-center rounded-2xl bg-slate-50 text-center">
                    <BarChart3 size={26} className="text-slate-300" />
                    <p className="mt-3 text-sm font-semibold text-slate-700">
                      No messages sent in this period
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Choose a longer period or launch a campaign.
                    </p>
                  </div>
                ) : (
                  <div className="flex h-[250px] items-end gap-1.5 sm:gap-3">
                    {data.chart.map((item, index) => {
                      const sentHeight = (item.sent / chartMax) * 100;
                      const failedHeight = (item.failed / chartMax) * 100;

                      return (
                        <div
                          key={`${item.label}-${index}`}
                          className="group flex h-full min-w-0 flex-1 flex-col justify-end"
                        >
                          <div className="relative flex h-full items-end justify-center gap-0.5">
                            <div
                              className="relative w-full max-w-8 rounded-t-md bg-blue-600 transition duration-300 group-hover:bg-blue-500"
                              style={{
                                height: `${sentHeight}%`,
                                minHeight: item.sent > 0 ? "3px" : "0",
                              }}
                            >
                              <div className="pointer-events-none absolute -top-12 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1.5 text-[10px] font-semibold text-white shadow-lg group-hover:block">
                                {item.label}: {formatNumber(item.sent)} sent,{" "}
                                {formatNumber(item.failed)} failed
                              </div>
                            </div>
                            <div
                              className="w-full max-w-5 rounded-t-md bg-rose-400 transition duration-300 group-hover:bg-rose-500"
                              style={{
                                height: `${failedHeight}%`,
                                minHeight: item.failed > 0 ? "3px" : "0",
                              }}
                            />
                          </div>
                          <p className="mt-3 h-4 truncate text-center text-[10px] font-medium text-slate-400 sm:text-xs">
                            {index % labelStep === 0 ? item.label : ""}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-400">
                        Total messages sent in this period
                      </p>
                      <p className="mt-1 text-lg font-bold text-slate-900">
                        {formatNumber(totals.sent)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-400">Total failed</p>
                      <p className="mt-1 text-lg font-bold text-rose-600">
                        {formatNumber(totals.failed)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Send results */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Send results
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Outcome of every contact processed
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <HorizontalMetric
                  label="Sent"
                  value={formatNumber(totals.sent)}
                  percent={pctOfProcessed(totals.sent)}
                  color="bg-emerald-500"
                  subtitle="Accepted by WhatsApp"
                />
                <HorizontalMetric
                  label="Failed"
                  value={formatNumber(totals.failed)}
                  percent={pctOfProcessed(totals.failed)}
                  color="bg-rose-500"
                  subtitle="Rejected by WhatsApp. See the reasons below"
                />
                <HorizontalMetric
                  label="Skipped"
                  value={formatNumber(totals.skipped)}
                  percent={pctOfProcessed(totals.skipped)}
                  color="bg-amber-400"
                  subtitle="Not eligible: no consent, opted out or inactive"
                />
              </div>

              <div className="mt-7 rounded-2xl bg-slate-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <Target size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Improve your results
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Many skipped contacts usually means consent has not been
                      recorded. Many failures usually point to number or account
                      limits. See the top reasons below.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Campaign report */}
          <section className="mb-7 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Campaign performance
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Campaigns started in this period.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <select
                    value={campaignFilter}
                    onChange={(e) => setCampaignFilter(e.target.value)}
                    className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-xs font-medium text-slate-600 outline-none focus:border-blue-500"
                  >
                    <option>All campaigns</option>
                    {campaignNames.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-xs font-medium text-slate-600 outline-none focus:border-blue-500"
                  >
                    <option value="All statuses">All statuses</option>
                    <option value="RUNNING">Sending</option>
                    <option value="PAUSED">Paused</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                    <option value="FAILED">Failed</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
                <button
                  type="button"
                  onClick={exportCampaigns}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  <Download size={14} />
                  CSV
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="px-5 py-4">Campaign</th>
                    <th className="px-4 py-4">Audience</th>
                    <th className="px-4 py-4">Sent</th>
                    <th className="px-4 py-4">Failed</th>
                    <th className="px-4 py-4">Success rate</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCampaigns.map((campaign) => {
                    const attempted = campaign.sentCount + campaign.failedCount;
                    const rate =
                      attempted > 0
                        ? (campaign.sentCount / attempted) * 100
                        : null;

                    return (
                      <tr
                        key={campaign.id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-5 py-4">
                          <Link
                            href={`/admin/campaigns/${campaign.id}`}
                            className="flex items-center gap-3"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                              <MessageCircle size={18} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900 hover:text-blue-700">
                                {campaign.campaignName}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                {campaign.templateName}
                              </p>
                            </div>
                          </Link>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-sm font-semibold text-slate-700">
                            {formatNumber(campaign.totalRecipients)}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {segmentLabel(campaign.audienceSegment)}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-slate-700">
                          {formatNumber(campaign.sentCount)}
                        </td>
                        <td
                          className={`px-4 py-4 text-sm font-semibold ${
                            campaign.failedCount > 0
                              ? "text-rose-600"
                              : "text-slate-700"
                          }`}
                        >
                          {formatNumber(campaign.failedCount)}
                        </td>
                        <td className="px-4 py-4">
                          {rate === null ? (
                            <span className="text-xs text-slate-400">—</span>
                          ) : (
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className="h-full rounded-full bg-emerald-500"
                                  style={{ width: `${rate}%` }}
                                />
                              </div>
                              <span className="text-xs font-bold text-slate-700">
                                {rate.toFixed(1)}%
                              </span>
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <CampaignStatusBadge status={campaign.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredCampaigns.length === 0 && (
                <div className="p-10 text-center text-sm text-slate-500">
                  {campaigns.length === 0
                    ? "No campaigns were started in this period."
                    : "No campaigns match the selected filters."}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
              <span>
                Showing {filteredCampaigns.length} campaign
                {filteredCampaigns.length === 1 ? "" : "s"}
              </span>
              <Link
                href="/admin/campaigns"
                className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-800"
              >
                Manage campaigns <ArrowRight size={14} />
              </Link>
            </div>
          </section>

          {/* Template performance + failure reasons */}
          <div className="mb-7 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">
                    Template performance
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Messages sent and failed per template.
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <FileSpreadsheet size={19} />
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {data.templates.length === 0 && (
                  <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                    No templates were used in this period.
                  </p>
                )}

                {data.templates.map((template, index) => {
                  const attempted = template.sent + template.failed;
                  const rate =
                    attempted > 0 ? (template.sent / attempted) * 100 : 0;
                  const colors = [
                    "bg-blue-600",
                    "bg-violet-500",
                    "bg-cyan-500",
                    "bg-emerald-500",
                  ];

                  return (
                    <div key={template.id}>
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {template.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {formatNumber(template.sent)} sent ·{" "}
                            {template.campaigns} campaign
                            {template.campaigns !== 1 ? "s" : ""}
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-sm font-bold text-slate-900">
                            {attempted > 0 ? `${rate.toFixed(1)}%` : "—"}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">success</p>
                        </div>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${colors[index % colors.length]}`}
                          style={{ width: `${rate}%` }}
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                        <span>{formatNumber(template.failed)} failed</span>
                        <span>
                          {formatNumber(template.recipients)} recipients
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/admin/templates"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                View message templates <ArrowRight size={15} />
              </Link>
            </section>

            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">
                    Top failure reasons
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    The most common errors returned by WhatsApp.
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <AlertCircle size={19} />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {data.failureReasons.length === 0 && (
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-sm font-semibold text-emerald-800">
                      No failed messages in this period
                    </p>
                    <p className="mt-1 text-xs text-emerald-700/80">
                      Every message WhatsApp was asked to send was accepted.
                    </p>
                  </div>
                )}

                {data.failureReasons.map((reason) => {
                  const hint = explainError(reason.code);

                  return (
                    <div
                      key={reason.code}
                      className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600">
                            Code {reason.code}
                          </span>
                          <p className="mt-2 text-sm leading-5 text-slate-700">
                            {reason.message ?? "No message returned"}
                          </p>
                          {hint && (
                            <p className="mt-1.5 text-xs leading-5 text-slate-500">
                              {hint}
                            </p>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-lg font-bold text-slate-900">
                            {formatNumber(reason.count)}
                          </p>
                          <p className="text-[10px] text-slate-400">messages</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Audience insights */}
          <section className="mb-7 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Audience insights
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your contact database and WhatsApp consent.
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Users size={19} />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <p className="text-xs text-slate-500">Total contacts</p>
                    <p className="mt-2 text-2xl font-bold text-slate-950">
                      {formatNumber(contacts.total)}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">All records</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <p className="text-xs text-slate-500">New in this period</p>
                    <p className="mt-2 text-2xl font-bold text-slate-950">
                      {formatNumber(totals.contactsAdded)}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Contacts added
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <HorizontalMetric
                    label="Opted in"
                    value={formatNumber(contacts.optedIn)}
                    percent={(contacts.optedIn / consentTotal) * 100}
                    color="bg-emerald-500"
                    subtitle="Can receive campaigns"
                  />
                  <HorizontalMetric
                    label="Consent not recorded"
                    value={formatNumber(contacts.unknown)}
                    percent={(contacts.unknown / consentTotal) * 100}
                    color="bg-amber-400"
                    subtitle="Skipped until consent is recorded"
                  />
                  <HorizontalMetric
                    label="Opted out"
                    value={formatNumber(contacts.optedOut)}
                    percent={(contacts.optedOut / consentTotal) * 100}
                    color="bg-rose-400"
                    subtitle="Never messaged"
                  />
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Contacts by loan category
                </p>
                <div className="mt-4 space-y-3">
                  {contacts.bySegment.length === 0 && (
                    <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                      No contacts yet.
                    </p>
                  )}
                  {contacts.bySegment.map((item) => (
                    <div key={item.segment}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-slate-700">
                          {segmentLabel(item.segment)}
                        </span>
                        <span className="font-bold text-slate-900">
                          {formatNumber(item.count)}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{
                            width: `${(item.count / consentTotal) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href="/admin/contacts"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  View contacts <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Date range */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <button
            type="button"
            onClick={() => setShowRange((current) => !current)}
            className="flex w-full items-center justify-between gap-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <CalendarDays size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Custom date range
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Report on any period of up to 366 days.
                </p>
              </div>
            </div>
            <ChevronDown
              size={18}
              className={`text-slate-400 transition ${showRange ? "rotate-180" : ""}`}
            />
          </button>

          {showRange && (
            <div className="mt-5 border-t border-slate-100 pt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
                <div>
                  <label
                    htmlFor="startDate"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Start date
                  </label>
                  <input
                    id="startDate"
                    type="date"
                    value={startDate}
                    max={endDate || undefined}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="endDate"
                    className="text-sm font-semibold text-slate-700"
                  >
                    End date
                  </label>
                  <input
                    id="endDate"
                    type="date"
                    value={endDate}
                    min={startDate || undefined}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyRange}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Apply range <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Footer */}
        <div className="mt-7 flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>Aarya Loans CRM · Reports & analytics</p>
          <p className="flex items-center gap-2">
            <Clock3 size={13} />
            Live data from your campaign database
          </p>
        </div>
      </div>
    </div>
  );
}
