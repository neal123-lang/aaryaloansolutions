
// "use client";

// import { useState } from "react";
// import {
//   ArrowDownRight,
//   ArrowRight,
//   ArrowUpRight,
//   BarChart3,
//   CalendarDays,
//   Check,
//   ChevronDown,
//   Clock3,
//   Download,
//   Eye,
//   FileText,
//   MessageCircle,
//   MoreHorizontal,
//   Plus,
//   Send,
//   ShieldCheck,
//   Sparkles,
//   Users,
//   Wallet,
//   Zap,
//   CircleCheck,
//   CircleDashed,
//   Smartphone,
//   TrendingUp,
// } from "lucide-react";
// import Link from "next/link";

// const performance = [
//   { day: "01", sent: 32, delivered: 25 },
//   { day: "03", sent: 43, delivered: 35 },
//   { day: "05", sent: 37, delivered: 30 },
//   { day: "07", sent: 58, delivered: 47 },
//   { day: "09", sent: 48, delivered: 40 },
//   { day: "11", sent: 67, delivered: 56 },
//   { day: "13", sent: 53, delivered: 43 },
//   { day: "15", sent: 73, delivered: 62 },
//   { day: "17", sent: 62, delivered: 52 },
//   { day: "19", sent: 82, delivered: 69 },
//   { day: "21", sent: 68, delivered: 57 },
//   { day: "23", sent: 92, delivered: 78 },
//   { day: "25", sent: 78, delivered: 66 },
//   { day: "27", sent: 96, delivered: 82 },
//   { day: "29", sent: 86, delivered: 74 },
// ];

// const campaigns = [
//   {
//     name: "Personal Loan — October",
//     description: "Promotional template",
//     status: "Completed",
//     contacts: "2,450",
//     delivered: "2,328",
//     rate: 95,
//     color: "blue",
//   },
//   {
//     name: "Festive Business Finance",
//     description: "Business loan campaign",
//     status: "Completed",
//     contacts: "1,820",
//     delivered: "1,674",
//     rate: 92,
//     color: "violet",
//   },
//   {
//     name: "Home Loan Enquiries",
//     description: "Follow-up template",
//     status: "Scheduled",
//     contacts: "960",
//     delivered: "—",
//     rate: 0,
//     color: "orange",
//   },
// ];

// const activities = [
//   {
//     icon: FileText,
//     title: "Contact list imported",
//     detail: "October leads · 1,240 contacts",
//     time: "10:42 AM",
//     color: "blue",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Template approved",
//     detail: "Personal loan promotional message",
//     time: "09:18 AM",
//     color: "green",
//   },
//   {
//     icon: Send,
//     title: "Campaign completed",
//     detail: "Festive Business Finance",
//     time: "Yesterday",
//     color: "violet",
//   },
// ];

// const quickActions = [
//   {
//     title: "Create campaign",
//     description: "Start a WhatsApp campaign",
//     href: "/admin/campaigns/create",
//     icon: Send,
//     tone: "blue",
//   },
//   {
//     title: "Import contacts",
//     description: "Upload a CSV or Excel list",
//     href: "/admin/contacts",
//     icon: Users,
//     tone: "violet",
//   },
//   {
//     title: "Message templates",
//     description: "Manage approved templates",
//     href: "/admin/templates",
//     icon: FileText,
//     tone: "orange",
//   },
// ];

// function formatNumber(value: number) {
//   return new Intl.NumberFormat("en-IN").format(value);
// }

// function MetricCard({
//   title,
//   value,
//   change,
//   description,
//   icon: Icon,
//   tone,
//   trend = "up",
// }: {
//   title: string;
//   value: string;
//   change: string;
//   description: string;
//   icon: React.ElementType;
//   tone: string;
//   trend?: "up" | "down";
// }) {
//   const tones: Record<string, string> = {
//     blue: "bg-blue-50 text-blue-600 ring-blue-100",
//     violet: "bg-violet-50 text-violet-600 ring-violet-100",
//     orange: "bg-orange-50 text-orange-600 ring-orange-100",
//     green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
//   };

//   return (
//     <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 sm:p-6">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <p className="text-xs font-medium text-slate-500">{title}</p>
//           <p className="mt-3 text-[29px] font-semibold tracking-[-0.055em] text-slate-950 sm:text-[32px]">
//             {value}
//           </p>
//         </div>
//         <div
//           className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ring-1 ${tones[tone]}`}
//         >
//           <Icon size={20} strokeWidth={1.8} />
//         </div>
//       </div>

//       <div className="mt-4 flex flex-wrap items-center gap-2">
//         <span
//           className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold ${
//             trend === "up"
//               ? "bg-emerald-50 text-emerald-700"
//               : "bg-rose-50 text-rose-600"
//           }`}
//         >
//           {trend === "up" ? (
//             <ArrowUpRight size={12} />
//           ) : (
//             <ArrowDownRight size={12} />
//           )}
//           {change}
//         </span>
//         <span className="text-[10px] text-slate-400">{description}</span>
//       </div>

//       <div
//         className={`absolute -bottom-12 -right-8 h-28 w-28 rounded-full opacity-[0.035] transition group-hover:scale-125 ${
//           tone === "blue"
//             ? "bg-blue-600"
//             : tone === "violet"
//               ? "bg-violet-600"
//               : tone === "orange"
//                 ? "bg-orange-600"
//                 : "bg-emerald-600"
//         }`}
//       />
//     </div>
//   );
// }

// function PerformanceChart({ range }: { range: string }) {
//   const [showSent, setShowSent] = useState(true);
//   const [showDelivered, setShowDelivered] = useState(true);

//   const points = performance;
//   const chartWidth = 700;
//   const chartHeight = 225;
//   const left = 12;
//   const right = 8;
//   const top = 15;
//   const bottom = 28;
//   const innerWidth = chartWidth - left - right;
//   const innerHeight = chartHeight - top - bottom;
//   const max = 110;

//   const makePoints = (key: "sent" | "delivered") =>
//     points
//       .map((point, index) => {
//         const x = left + (index / (points.length - 1)) * innerWidth;
//         const y = top + innerHeight - (point[key] / max) * innerHeight;
//         return `${x},${y}`;
//       })
//       .join(" ");

//   const makeArea = (key: "sent" | "delivered") =>
//     `${left},${top + innerHeight} ${makePoints(key)} ${
//       left + innerWidth
//     },${top + innerHeight}`;

//   return (
//     <div>
//       <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//         <div className="flex flex-wrap items-center gap-4">
//           <button
//             type="button"
//             onClick={() => setShowSent((value) => !value)}
//             className={`flex items-center gap-2 text-[11px] font-medium ${
//               showSent ? "text-slate-700" : "text-slate-400"
//             }`}
//           >
//             <span
//               className={`h-2.5 w-2.5 rounded-full ${
//                 showSent ? "bg-blue-600" : "bg-slate-300"
//               }`}
//             />
//             Messages sent
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowDelivered((value) => !value)}
//             className={`flex items-center gap-2 text-[11px] font-medium ${
//               showDelivered ? "text-slate-700" : "text-slate-400"
//             }`}
//           >
//             <span
//               className={`h-2.5 w-2.5 rounded-full ${
//                 showDelivered ? "bg-violet-500" : "bg-slate-300"
//               }`}
//             />
//             Delivered
//           </button>
//         </div>
//         <span className="text-[10px] text-slate-400">
//           {range === "7 days"
//             ? "Last 7 days · Demo"
//             : range === "90 days"
//               ? "Last 90 days · Demo"
//               : "October 2026 · Demo"}
//         </span>
//       </div>

//       <div className="w-full overflow-hidden">
//         <svg
//           viewBox={`0 0 ${chartWidth} ${chartHeight}`}
//           className="h-auto w-full overflow-visible"
//           role="img"
//           aria-label="Illustrative chart of sent and delivered messages"
//         >
//           <defs>
//             <linearGradient id="sentArea" x1="0" y1="0" x2="0" y2="1">
//               <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
//               <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
//             </linearGradient>
//             <linearGradient id="deliveredArea" x1="0" y1="0" x2="0" y2="1">
//               <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.10" />
//               <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
//             </linearGradient>
//           </defs>

//           {[0, 25, 50, 75, 100].map((tick) => {
//             const y = top + innerHeight - (tick / max) * innerHeight;
//             return (
//               <g key={tick}>
//                 <line
//                   x1={left}
//                   y1={y}
//                   x2={chartWidth - right}
//                   y2={y}
//                   stroke="#e9edf4"
//                   strokeDasharray="4 5"
//                 />
//                 <text
//                   x={left}
//                   y={y - 6}
//                   fill="#94a3b8"
//                   fontSize="10"
//                 >
//                   {tick}k
//                 </text>
//               </g>
//             );
//           })}

//           {showSent && (
//             <>
//               <polygon points={makeArea("sent")} fill="url(#sentArea)" />
//               <polyline
//                 points={makePoints("sent")}
//                 fill="none"
//                 stroke="#2563eb"
//                 strokeWidth="2.5"
//                 strokeLinejoin="round"
//                 strokeLinecap="round"
//                 vectorEffect="non-scaling-stroke"
//               />
//             </>
//           )}

//           {showDelivered && (
//             <>
//               <polygon
//                 points={makeArea("delivered")}
//                 fill="url(#deliveredArea)"
//               />
//               <polyline
//                 points={makePoints("delivered")}
//                 fill="none"
//                 stroke="#8b5cf6"
//                 strokeWidth="2.5"
//                 strokeLinejoin="round"
//                 strokeLinecap="round"
//                 vectorEffect="non-scaling-stroke"
//               />
//             </>
//           )}

//           {points.map((point, index) => {
//             if (index % 2 !== 0 && index !== points.length - 1) return null;
//             const x = left + (index / (points.length - 1)) * innerWidth;
//             return (
//               <text
//                 key={point.day}
//                 x={x}
//                 y={chartHeight - 7}
//                 textAnchor="middle"
//                 fill="#94a3b8"
//                 fontSize="10"
//               >
//                 {point.day}
//               </text>
//             );
//           })}
//         </svg>
//       </div>
//     </div>
//   );
// }

// export default function AdminDashboardPage() {
//   const [range, setRange] = useState("30 days");
//   const [showAllActivity, setShowAllActivity] = useState(false);

//   return (
//     <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
//       {/* Demo-data notice */}
//       <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50/80 px-4 py-3">
//         <div className="flex items-center gap-2.5">
//           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
//             <Sparkles size={16} />
//           </div>
//           <div>
//             <p className="text-xs font-semibold text-blue-950">
//               Preview dashboard
//             </p>
//             <p className="mt-0.5 text-[10px] leading-4 text-blue-700/80">
//               Sample metrics are displayed. Connect the Meta API to show live
//               campaign data.
//             </p>
//           </div>
//         </div>
//         <span className="rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-700">
//           Demo data
//         </span>
//       </div>

//       {/* Welcome / actions */}
//       <section className="relative overflow-hidden rounded-[24px] bg-[#0A1730] p-6 text-white shadow-xl shadow-blue-950/[0.08] sm:p-8 xl:p-9">
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(59,130,246,0.24),transparent_42%),radial-gradient(ellipse_at_65%_120%,rgba(249,115,22,0.12),transparent_35%)]" />
//         <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:32px_32px]" />

//         <div className="relative flex flex-col justify-between gap-8 xl:flex-row xl:items-center">
//           <div className="max-w-2xl">
//             <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-blue-100">
//               <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
//               AARYA LOANS · CAMPAIGN STUDIO
//             </div>
//             <h1 className="text-3xl font-semibold tracking-[-0.045em] sm:text-[40px] sm:leading-[1.15]">
//               Your campaign command
//               <br className="hidden sm:block" /> centre.
//               <span className="text-orange-400"> One clear view.</span>
//             </h1>
//             <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300/75">
//               Monitor outreach, organise customer contacts, and manage your
//               WhatsApp campaign workflow from one workspace.
//             </p>

//             <div className="mt-7 flex flex-wrap gap-3">
//               <Link
//                 href="/admin/campaigns/create"
//                 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500"
//               >
//                 <Plus size={16} />
//                 Create campaign
//                 <ArrowRight size={14} />
//               </Link>
//               <Link
//                 href="/admin/contacts"
//                 className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 text-xs font-semibold text-white transition hover:bg-white/10"
//               >
//                 <Users size={15} />
//                 Manage contacts
//               </Link>
//             </div>
//           </div>

//           <div className="grid w-full max-w-[390px] grid-cols-2 gap-3 xl:min-w-[350px]">
//             <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
//               <div className="flex items-center justify-between">
//                 <MessageCircle size={18} className="text-emerald-300" />
//                 <span className="text-[9px] font-medium text-slate-400">
//                   PREVIEW
//                 </span>
//               </div>
//               <p className="mt-5 text-2xl font-semibold tracking-tight">—</p>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 API connection
//               </p>
//               <p className="mt-3 text-[9px] font-medium text-amber-300">
//                 Awaiting integration
//               </p>
//             </div>
//             <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
//               <div className="flex items-center justify-between">
//                 <Users size={18} className="text-blue-300" />
//                 <span className="text-[9px] font-medium text-slate-400">
//                   PREVIEW
//                 </span>
//               </div>
//               <p className="mt-5 text-2xl font-semibold tracking-tight">—</p>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 Active contacts
//               </p>
//               <p className="mt-3 text-[9px] font-medium text-slate-400">
//                 Import to begin
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Page controls */}
//       <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//         <div>
//           <h2 className="text-lg font-semibold tracking-tight text-slate-950">
//             Performance overview
//           </h2>
//           <p className="mt-1 text-xs text-slate-500">
//             Illustrative campaign metrics for the dashboard preview.
//           </p>
//         </div>
//         <div className="flex flex-wrap items-center gap-2">
//           <div className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600">
//             <CalendarDays size={15} className="text-slate-400" />
//             October 2026
//           </div>
//           <button
//             type="button"
//             onClick={() => window.print()}
//             className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
//           >
//             <Download size={15} />
//             Export view
//           </button>
//         </div>
//       </div>

//       {/* KPI cards */}
//       <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
//         <MetricCard
//           title="Total contacts"
//           value="12,480"
//           change="+12.8%"
//           description="vs. previous period"
//           icon={Users}
//           tone="blue"
//         />
//         <MetricCard
//           title="Messages sent"
//           value="24,860"
//           change="+8.4%"
//           description="vs. previous period"
//           icon={Send}
//           tone="violet"
//         />
//         <MetricCard
//           title="Delivery rate"
//           value="94.2%"
//           change="+2.1%"
//           description="vs. previous period"
//           icon={CircleCheck}
//           tone="green"
//         />
//         <MetricCard
//           title="Active campaigns"
//           value="08"
//           change="2 scheduled"
//           description="in this workspace"
//           icon={Zap}
//           tone="orange"
//         />
//       </section>

//       {/* Main chart + channel status */}
//       <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]">
//         <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 sm:p-6">
//           <div className="flex flex-wrap items-start justify-between gap-4">
//             <div>
//               <div className="flex items-center gap-2">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                   <TrendingUp size={18} />
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-semibold text-slate-900">
//                     Messaging performance
//                   </h3>
//                   <p className="mt-1 text-[10px] text-slate-400">
//                     Sent vs. delivered messages
//                   </p>
//                 </div>
//               </div>
//               <p className="mt-5 text-[30px] font-semibold tracking-[-0.05em] text-slate-950">
//                 24,860
//                 <span className="ml-2 text-xs font-medium tracking-normal text-slate-400">
//                   messages
//                 </span>
//               </p>
//             </div>
//             <div className="relative">
//               <select
//                 value={range}
//                 onChange={(event) => setRange(event.target.value)}
//                 aria-label="Chart time range"
//                 className="h-9 appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-[10px] font-medium text-slate-600 outline-none focus:border-blue-400"
//               >
//                 <option>7 days</option>
//                 <option>30 days</option>
//                 <option>90 days</option>
//               </select>
//               <ChevronDown
//                 size={13}
//                 className="pointer-events-none absolute right-2.5 top-3 text-slate-400"
//               />
//             </div>
//           </div>
//           <div className="mt-5">
//             <PerformanceChart range={range} />
//           </div>
//           <p className="mt-3 border-t border-slate-100 pt-3 text-[10px] leading-5 text-slate-400">
//             Illustrative trend only. Replace this dataset with actual campaign
//             analytics from your backend.
//           </p>
//         </div>

//         {/* WhatsApp connection card */}
//         <div className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 sm:p-6">
//           <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-100/50 blur-2xl" />

//           <div className="relative flex items-start justify-between">
//             <div>
//               <h3 className="text-sm font-semibold text-slate-900">
//                 WhatsApp integration
//               </h3>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 Official Meta Business Platform
//               </p>
//             </div>
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
//               <Smartphone size={19} />
//             </div>
//           </div>

//           <div className="relative mt-6 rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
//             <div className="flex items-center gap-2">
//               <CircleDashed size={17} className="text-amber-600" />
//               <span className="text-xs font-semibold text-amber-900">
//                 Setup required
//               </span>
//             </div>
//             <p className="mt-2 text-[11px] leading-5 text-amber-800/80">
//               Connect your WhatsApp Business Account before sending campaigns
//               or retrieving delivery statistics.
//             </p>
//           </div>

//           <div className="relative mt-5 space-y-4">
//             {[
//               { label: "Business account", status: "Not verified" },
//               { label: "Phone number", status: "Not connected" },
//               { label: "Message templates", status: "Awaiting sync" },
//             ].map((item) => (
//               <div
//                 key={item.label}
//                 className="flex items-center justify-between gap-3"
//               >
//                 <span className="text-[11px] text-slate-500">
//                   {item.label}
//                 </span>
//                 <span className="text-[10px] font-medium text-slate-400">
//                   {item.status}
//                 </span>
//               </div>
//             ))}
//           </div>

//           <div className="relative mt-auto pt-6">
//             <a
//               href="/admin/whatsapp"
//               className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0A1730] text-xs font-semibold text-white transition hover:bg-blue-950"
//             >
//               Configure integration
//               <ArrowRight size={15} />
//             </a>
//             <p className="mt-3 text-center text-[9px] text-slate-400">
//               Status is illustrative until connected to Meta.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Campaigns and activity */}
//       <section className="grid grid-cols-1 gap-5 2xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.8fr)]">
//         <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
//           <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
//             <div>
//               <h3 className="text-sm font-semibold text-slate-900">
//                 Recent campaigns
//               </h3>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 Campaign activity · sample records
//               </p>
//             </div>
//             <a
//               href="/admin/campaigns"
//               className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 transition hover:text-blue-700"
//             >
//               View all <ArrowRight size={13} />
//             </a>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[570px] text-left">
//               <thead>
//                 <tr className="bg-slate-50/70">
//                   <th className="px-5 py-3 text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:px-6">
//                     Campaign
//                   </th>
//                   <th className="px-4 py-3 text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                     Audience
//                   </th>
//                   <th className="px-4 py-3 text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                     Delivery
//                   </th>
//                   <th className="px-5 py-3 text-right text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:px-6">
//                     Status
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100">
//                 {campaigns.map((campaign) => (
//                   <tr
//                     key={campaign.name}
//                     className="transition hover:bg-slate-50/70"
//                   >
//                     <td className="px-5 py-4 sm:px-6">
//                       <div className="flex items-center gap-3">
//                         <div
//                           className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
//                             campaign.color === "blue"
//                               ? "bg-blue-50 text-blue-600"
//                               : campaign.color === "violet"
//                                 ? "bg-violet-50 text-violet-600"
//                                 : "bg-orange-50 text-orange-600"
//                           }`}
//                         >
//                           <MessageCircle size={16} />
//                         </div>
//                         <div>
//                           <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800">
//                             {campaign.name}
//                           </p>
//                           <p className="mt-1 text-[10px] text-slate-400">
//                             {campaign.description}
//                           </p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-4 py-4 text-[11px] font-medium text-slate-600">
//                       {campaign.contacts}
//                     </td>
//                     <td className="px-4 py-4">
//                       {campaign.rate > 0 ? (
//                         <>
//                           <p className="text-[11px] font-semibold text-slate-700">
//                             {campaign.rate}%
//                           </p>
//                           <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
//                             <div
//                               className={`h-full rounded-full ${
//                                 campaign.color === "violet"
//                                   ? "bg-violet-500"
//                                   : "bg-blue-600"
//                               }`}
//                               style={{ width: `${campaign.rate}%` }}
//                             />
//                           </div>
//                         </>
//                       ) : (
//                         <span className="text-[11px] text-slate-400">—</span>
//                       )}
//                     </td>
//                     <td className="px-5 py-4 text-right sm:px-6">
//                       <span
//                         className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-[9px] font-semibold ${
//                           campaign.status === "Completed"
//                             ? "bg-emerald-50 text-emerald-700"
//                             : "bg-orange-50 text-orange-700"
//                         }`}
//                       >
//                         <span
//                           className={`h-1.5 w-1.5 rounded-full ${
//                             campaign.status === "Completed"
//                               ? "bg-emerald-500"
//                               : "bg-orange-500"
//                           }`}
//                         />
//                         {campaign.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
//             <p className="text-[10px] text-slate-400">
//               Showing 3 sample campaigns
//             </p>
//             <a
//               href="/admin/campaigns/create"
//               className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-100"
//             >
//               <Plus size={13} />
//               New campaign
//             </a>
//           </div>
//         </div>

//         {/* Activity feed */}
//         <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 sm:p-6">
//           <div className="flex items-center justify-between gap-3">
//             <div>
//               <h3 className="text-sm font-semibold text-slate-900">
//                 Recent activity
//               </h3>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 Illustrative workspace events
//               </p>
//             </div>
//             <button
//               type="button"
//               onClick={() => setShowAllActivity((value) => !value)}
//               className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//               aria-label="Toggle activity details"
//             >
//               <MoreHorizontal size={19} />
//             </button>
//           </div>

//           <div className="relative mt-6 space-y-6">
//             <div className="absolute bottom-6 left-[17px] top-5 w-px bg-slate-100" />

//             {(showAllActivity
//               ? [...activities, ...activities.slice(0, 1)]
//               : activities
//             ).map((activity, index) => {
//               const Icon = activity.icon;
//               return (
//                 <div key={`${activity.title}-${index}`} className="relative flex gap-3.5">
//                   <div
//                     className={`relative z-10 flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-xl ring-4 ring-white ${
//                       activity.color === "blue"
//                         ? "bg-blue-50 text-blue-600"
//                         : activity.color === "green"
//                           ? "bg-emerald-50 text-emerald-600"
//                           : "bg-violet-50 text-violet-600"
//                     }`}
//                   >
//                     <Icon size={15} />
//                   </div>
//                   <div className="min-w-0 flex-1 pt-0.5">
//                     <p className="text-[11px] font-semibold text-slate-800">
//                       {activity.title}
//                     </p>
//                     <p className="mt-1 text-[10px] leading-5 text-slate-400">
//                       {activity.detail}
//                     </p>
//                     <p className="mt-2 flex items-center gap-1 text-[9px] text-slate-400">
//                       <Clock3 size={11} />
//                       {activity.time}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="mt-6 border-t border-slate-100 pt-4">
//             <a
//               href="/admin/reports"
//               className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-[11px] font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700"
//             >
//               View campaign reports
//               <ArrowRight size={14} />
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* Quick access */}
//       <section>
//         <div className="mb-4">
//           <h2 className="text-sm font-semibold text-slate-900">
//             Quick access
//           </h2>
//           <p className="mt-1 text-[10px] text-slate-400">
//             Shortcuts for your everyday workflow
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//           {quickActions.map((action) => {
//             const Icon = action.icon;
//             return (
//               <a
//                 key={action.title}
//                 href={action.href}
//                 className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50"
//               >
//                 <div
//                   className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] transition group-hover:scale-105 ${
//                     action.tone === "blue"
//                       ? "bg-blue-50 text-blue-600"
//                       : action.tone === "violet"
//                         ? "bg-violet-50 text-violet-600"
//                         : "bg-orange-50 text-orange-600"
//                   }`}
//                 >
//                   <Icon size={21} strokeWidth={1.8} />
//                 </div>
//                 <div className="min-w-0 flex-1">
//                   <p className="text-xs font-semibold text-slate-900">
//                     {action.title}
//                   </p>
//                   <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
//                     {action.description}
//                   </p>
//                 </div>
//                 <ArrowRight
//                   size={16}
//                   className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
//                 />
//               </a>
//             );
//           })}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-5 text-[10px] text-slate-400 sm:flex-row sm:items-center">
//         <p>
//           © {new Date().getFullYear()} Aarya Loans Solution Pvt. Ltd.
//         </p>
//         <div className="flex flex-wrap items-center gap-4">
//           <span className="flex items-center gap-1.5">
//             <ShieldCheck size={12} />
//             Internal workspace
//           </span>
//           <span>Campaign analytics preview</span>
//         </div>
//       </footer>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  CircleCheck,
  CircleDashed,
  Clock3,
  Download,
  FileText,
  LoaderCircle,
  MessageCircle,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

import { api } from "@/lib/api-client";
import { CampaignStatusBadge } from "@/components/campaign-status-badge";
import {
  formatNumber,
  segmentLabel,
  type CampaignStatusApi,
} from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type RangeKey = "7d" | "30d" | "90d";

type Totals = {
  sent: number;
  failed: number;
  skipped: number;
  attempted: number;
  successRate: number | null;
  campaigns: number;
  contactsAdded: number;
};

type ReportData = {
  range: { from: string; to: string; days: number; granularity: string };
  totals: Totals;
  previous: Totals;
  chart: { label: string; sent: number; failed: number }[];
};

type ContactStats = {
  total: number;
  active: number;
  optedIn: number;
  optedOut: number;
  unknown: number;
};

type CampaignStats = {
  totalCampaigns: number;
  byStatus: Record<string, number>;
};

type RecentCampaign = {
  id: number;
  campaignName: string;
  status: CampaignStatusApi;
  audienceSegment: string | null;
  totalRecipients: number;
  sentCount: number;
  failedCount: number;
  skippedCount: number;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  template?: { name: string };
  createdBy?: { name: string };
};

type CheckStatus = "CONNECTED" | "ACTION_REQUIRED" | "NOT_CONNECTED";

type WhatsAppSummary = {
  envReady: boolean;
  meta: {
    phone: {
      displayPhoneNumber: string | null;
      verifiedName: string | null;
    } | null;
  };
  checks: {
    key: string;
    title: string;
    status: CheckStatus;
    detail: string;
  }[];
};

type Change = { text: string; tone: "up" | "down" | "flat" };

type Activity = {
  key: string;
  kind: "created" | "started" | "completed" | "failed" | "cancelled";
  title: string;
  detail: string;
  at: string;
};

const RANGE_OPTIONS: { key: RangeKey; label: string }[] = [
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "90d", label: "90 days" },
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
    description: "Upload a CSV list of contacts",
    href: "/admin/contacts",
    icon: Users,
    tone: "violet",
  },
  {
    title: "Message templates",
    description: "Sync and review approved templates",
    href: "/admin/templates",
    icon: FileText,
    tone: "orange",
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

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

function formatDayShort(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  });
}

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function timeAgo(iso: string) {
  const seconds = Math.max(
    0,
    Math.round((Date.now() - new Date(iso).getTime()) / 1000),
  );

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours !== 1 ? "s" : ""} ago`;

  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;

  return formatDay(iso);
}

function buildActivities(campaigns: RecentCampaign[]): Activity[] {
  const events: Activity[] = [];

  for (const c of campaigns) {
    events.push({
      key: `${c.id}-created`,
      kind: "created",
      title: "Campaign created",
      detail: `${c.campaignName}${c.createdBy ? ` · ${c.createdBy.name}` : ""}`,
      at: c.createdAt,
    });

    if (c.startedAt) {
      events.push({
        key: `${c.id}-started`,
        kind: "started",
        title: "Campaign started",
        detail: `${c.campaignName} · ${formatNumber(c.totalRecipients)} recipients`,
        at: c.startedAt,
      });
    }

    if (c.completedAt && c.status === "COMPLETED") {
      events.push({
        key: `${c.id}-completed`,
        kind: "completed",
        title: "Campaign completed",
        detail: `${c.campaignName} · ${formatNumber(c.sentCount)} sent, ${formatNumber(c.failedCount)} failed`,
        at: c.completedAt,
      });
    }

    if (c.status === "FAILED") {
      events.push({
        key: `${c.id}-failed`,
        kind: "failed",
        title: "Campaign failed",
        detail: c.campaignName,
        at: c.completedAt ?? c.startedAt ?? c.createdAt,
      });
    }

    if (c.status === "CANCELLED") {
      events.push({
        key: `${c.id}-cancelled`,
        kind: "cancelled",
        title: "Campaign cancelled",
        detail: c.campaignName,
        at: c.completedAt ?? c.createdAt,
      });
    }
  }

  return events
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 8);
}

/** A readable axis: 4 equal steps with whole-number values. */
function niceScale(value: number) {
  const rough = Math.max(value, 1) / 4;
  const pow = 10 ** Math.floor(Math.log10(rough));
  const n = rough / pow;
  const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow;

  return { step, max: step * 4 };
}

const axisLabel = (value: number) =>
  value >= 1000 ? `${Number((value / 1000).toFixed(1))}k` : String(value);

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */

function MetricCard({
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
  icon: React.ElementType;
  tone: string;
}) {
  const tones: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
    orange: "bg-orange-50 text-orange-600 ring-orange-100",
    green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  };

  const badge =
    change.tone === "up"
      ? "bg-emerald-50 text-emerald-700"
      : change.tone === "down"
        ? "bg-rose-50 text-rose-600"
        : "bg-slate-100 text-slate-500";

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
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold ${badge}`}
        >
          {change.tone === "up" && <ArrowUpRight size={12} />}
          {change.tone === "down" && <ArrowDownRight size={12} />}
          {change.text}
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

function PerformanceChart({
  data,
}: {
  data: { label: string; sent: number; failed: number }[];
}) {
  const [showSent, setShowSent] = useState(true);
  const [showFailed, setShowFailed] = useState(true);

  const chartWidth = 700;
  const chartHeight = 225;
  const left = 34;
  const right = 8;
  const top = 15;
  const bottom = 28;
  const innerWidth = chartWidth - left - right;
  const innerHeight = chartHeight - top - bottom;

  const peak = Math.max(...data.map((d) => Math.max(d.sent, d.failed)), 0);
  const { step, max } = niceScale(peak);
  const hasData = data.some((d) => d.sent > 0 || d.failed > 0);

  const xFor = (index: number) =>
    data.length === 1
      ? left + innerWidth / 2
      : left + (index / (data.length - 1)) * innerWidth;

  const yFor = (value: number) => top + innerHeight - (value / max) * innerHeight;

  const makePoints = (key: "sent" | "failed") =>
    data.map((point, index) => `${xFor(index)},${yFor(point[key])}`).join(" ");

  const makeArea = (key: "sent" | "failed") =>
    `${xFor(0)},${top + innerHeight} ${makePoints(key)} ${xFor(data.length - 1)},${
      top + innerHeight
    }`;

  const labelStep = Math.max(1, Math.ceil(data.length / 8));

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-4">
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
          onClick={() => setShowFailed((value) => !value)}
          className={`flex items-center gap-2 text-[11px] font-medium ${
            showFailed ? "text-slate-700" : "text-slate-400"
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              showFailed ? "bg-rose-500" : "bg-slate-300"
            }`}
          />
          Failed
        </button>
      </div>

      {!hasData ? (
        <div className="flex h-[225px] flex-col items-center justify-center rounded-2xl bg-slate-50 text-center">
          <TrendingUp size={24} className="text-slate-300" />
          <p className="mt-3 text-sm font-semibold text-slate-700">
            No messages sent in this period
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Launch a campaign or choose a longer period.
          </p>
        </div>
      ) : (
        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="Chart of messages sent and failed over time"
          >
            <defs>
              <linearGradient id="sentArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="failedArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0, 1, 2, 3, 4].map((tick) => {
              const value = tick * step;
              const y = yFor(value);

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
                  <text x={left - 6} y={y + 3} textAnchor="end" fill="#94a3b8" fontSize="10">
                    {axisLabel(value)}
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

            {showFailed && (
              <>
                <polygon points={makeArea("failed")} fill="url(#failedArea)" />
                <polyline
                  points={makePoints("failed")}
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            )}

            {data.length <= 40 &&
              data.map((point, index) => (
                <circle
                  key={`${point.label}-${index}`}
                  cx={xFor(index)}
                  cy={yFor(Math.max(point.sent, showSent ? 0 : point.failed))}
                  r="6"
                  fill="transparent"
                >
                  <title>
                    {`${point.label}: ${formatNumber(point.sent)} sent, ${formatNumber(point.failed)} failed`}
                  </title>
                </circle>
              ))}

            {data.map((point, index) => {
              if (index % labelStep !== 0) return null;

              return (
                <text
                  key={`${point.label}-label-${index}`}
                  x={xFor(index)}
                  y={chartHeight - 7}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                >
                  {point.label}
                </text>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function AdminDashboardPage() {
  const [range, setRange] = useState<RangeKey>("30d");
  const [showAllActivity, setShowAllActivity] = useState(false);

  const [report, setReport] = useState<ReportData | null>(null);
  const [contactStats, setContactStats] = useState<ContactStats | null>(null);
  const [campaignStats, setCampaignStats] = useState<CampaignStats | null>(null);
  const [recent, setRecent] = useState<RecentCampaign[]>([]);
  const [firstName, setFirstName] = useState("");

  const [whatsapp, setWhatsapp] = useState<WhatsAppSummary | null>(null);
  const [whatsappFailed, setWhatsappFailed] = useState(false);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [pollKey, setPollKey] = useState(0);

  const requestId = useRef(0);

  /* ---------------------------- data loading ---------------------------- */

  // Main numbers: refreshed on range change, manual refresh and while sending.
  useEffect(() => {
    const id = ++requestId.current;

    async function load() {
      setRefreshing(true);

      try {
        const [reportRes, contactsRes, statsRes, recentRes] = await Promise.all([
          api<ReportData>(`/api/reports?period=${range}`),
          api<ContactStats>("/api/contacts/stats"),
          api<CampaignStats>("/api/campaigns/stats"),
          api<{ data: RecentCampaign[] }>("/api/campaigns?limit=8"),
        ]);

        if (id !== requestId.current) return;

        setReport(reportRes);
        setContactStats(contactsRes);
        setCampaignStats(statsRes);
        setRecent(recentRes.data);
        setError("");
      } catch (err) {
        if (id !== requestId.current) return;
        setError(
          err instanceof Error ? err.message : "Unable to load the dashboard.",
        );
      } finally {
        if (id === requestId.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    }

    load();
  }, [range, reloadKey, pollKey]);

  // Who is signed in (for the greeting).
  useEffect(() => {
    api<{ admin: { name: string } }>("/api/auth/me")
      .then((res) => setFirstName(res.admin.name.split(" ")[0] ?? ""))
      .catch(() => {});
  }, []);

  // WhatsApp status comes from Meta, so it loads separately and never blocks the page.
  useEffect(() => {
    let cancelled = false;
    setWhatsappFailed(false);

    api<WhatsAppSummary>("/api/admins/whatsapp/account")
      .then((res) => {
        if (!cancelled) setWhatsapp(res);
      })
      .catch(() => {
        if (!cancelled) setWhatsappFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // Refresh automatically while a campaign is sending.
  const sendingNow =
    (campaignStats?.byStatus["RUNNING"] ?? 0) +
    (campaignStats?.byStatus["QUEUING"] ?? 0);

  useEffect(() => {
    if (sendingNow === 0) return;

    const timer = setInterval(() => setPollKey((key) => key + 1), 10000);
    return () => clearInterval(timer);
  }, [sendingNow]);

  /* ------------------------------ derived ------------------------------- */

  const totals = report?.totals;
  const previous = report?.previous;

  const rangeLabel = report
    ? `${formatDayShort(report.range.from)} – ${formatDayShort(report.range.to)}`
    : "Loading...";

  const scheduledCount = campaignStats?.byStatus["SCHEDULED"] ?? 0;

  const contactChange: Change =
    totals && totals.contactsAdded > 0
      ? { text: `+${formatNumber(totals.contactsAdded)}`, tone: "up" }
      : { text: "No new contacts", tone: "flat" };

  const issues = whatsapp
    ? whatsapp.checks.filter((c) => c.status === "ACTION_REQUIRED")
    : [];

  const coreKeys = ["config", "connection", "waba", "phone"];
  const whatsappReady = whatsapp
    ? coreKeys.every(
        (key) => whatsapp.checks.find((c) => c.key === key)?.status === "CONNECTED",
      )
    : false;

  const checkOf = (key: string) => whatsapp?.checks.find((c) => c.key === key);

  const activities = buildActivities(recent);
  const visibleActivities = showAllActivity ? activities : activities.slice(0, 4);

  function exportChart() {
    if (!report) return;

    const rows = [
      ["Period", "Messages sent", "Failed"],
      ...report.chart.map((point) => [point.label, point.sent, point.failed]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `aarya-messages-${range}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  /* -------------------------------- render ------------------------------ */

  if (loading && !report) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <LoaderCircle size={24} className="mx-auto animate-spin text-blue-500" />
          <p className="mt-3 text-xs text-slate-400">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={17} className="shrink-0 text-red-700" />
            <p className="text-xs font-semibold text-red-900">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50"
          >
            <RefreshCw size={13} /> Try again
          </button>
        </div>
      )}

      {/* Setup notice (only when something needs attention) */}
      {issues.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-amber-600 shadow-sm">
              <AlertTriangle size={16} />
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-950">
                Finish setting up before you send
              </p>
              <p className="mt-0.5 text-[10px] leading-4 text-amber-800/80">
                {issues[0].detail}
                {issues.length > 1 ? ` (+${issues.length - 1} more)` : ""}
              </p>
            </div>
          </div>
          <Link
            href="/admin/whatsapp"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-[10px] font-bold text-amber-900 hover:bg-amber-100"
          >
            Review setup <ArrowRight size={12} />
          </Link>
        </div>
      )}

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
              {firstName ? `Welcome back, ${firstName}. ` : ""}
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
                <span className="text-[9px] font-medium text-slate-400">LIVE</span>
              </div>
              <p className="mt-5 text-2xl font-semibold tracking-tight">
                {whatsapp
                  ? whatsappReady
                    ? "Connected"
                    : "Attention"
                  : whatsappFailed
                    ? "Unknown"
                    : "Checking..."}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">API connection</p>
              <p
                className={`mt-3 text-[9px] font-medium ${
                  whatsappReady ? "text-emerald-300" : "text-amber-300"
                }`}
              >
                {whatsapp?.meta.phone?.displayPhoneNumber ??
                  (whatsappReady ? "Ready to send" : "Setup required")}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <Users size={18} className="text-blue-300" />
                <span className="text-[9px] font-medium text-slate-400">LIVE</span>
              </div>
              <p className="mt-5 text-2xl font-semibold tracking-tight">
                {contactStats ? formatNumber(contactStats.active) : "—"}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">Active contacts</p>
              <p className="mt-3 text-[9px] font-medium text-slate-400">
                {contactStats
                  ? contactStats.total === 0
                    ? "Import to begin"
                    : `${formatNumber(contactStats.optedIn)} with consent`
                  : ""}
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
            Messages WhatsApp accepted and rejected in the selected period.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600">
            <CalendarDays size={15} className="text-slate-400" />
            {rangeLabel}
          </div>
          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            disabled={refreshing}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
          <button
            type="button"
            onClick={exportChart}
            disabled={!report}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <Download size={15} />
            Export CSV
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <MetricCard
          title="Total contacts"
          value={contactStats ? formatNumber(contactStats.total) : "—"}
          change={contactChange}
          description="added in this period"
          icon={Users}
          tone="blue"
        />
        <MetricCard
          title="Messages sent"
          value={totals ? formatNumber(totals.sent) : "—"}
          change={
            totals && previous
              ? percentChange(totals.sent, previous.sent)
              : { text: "—", tone: "flat" }
          }
          description="vs. previous period"
          icon={Send}
          tone="violet"
        />
        <MetricCard
          title="Success rate"
          value={
            totals?.successRate !== null && totals?.successRate !== undefined
              ? `${totals.successRate}%`
              : "—"
          }
          change={
            totals && previous
              ? pointsChange(totals.successRate, previous.successRate)
              : { text: "—", tone: "flat" }
          }
          description="vs. previous period"
          icon={CircleCheck}
          tone="green"
        />
        <MetricCard
          title="Active campaigns"
          value={String(sendingNow).padStart(2, "0")}
          change={{
            text: `${scheduledCount} scheduled`,
            tone: scheduledCount > 0 ? "up" : "flat",
          }}
          description={sendingNow > 0 ? "sending right now" : "none sending now"}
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
                    Sent vs. failed messages
                  </p>
                </div>
              </div>
              <p className="mt-5 text-[30px] font-semibold tracking-[-0.05em] text-slate-950">
                {totals ? formatNumber(totals.sent) : "—"}
                <span className="ml-2 text-xs font-medium tracking-normal text-slate-400">
                  messages sent
                </span>
              </p>
            </div>
            <div className="relative">
              <select
                value={range}
                onChange={(event) => setRange(event.target.value as RangeKey)}
                aria-label="Chart time range"
                className="h-9 appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-[10px] font-medium text-slate-600 outline-none focus:border-blue-400"
              >
                {RANGE_OPTIONS.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={13}
                className="pointer-events-none absolute right-2.5 top-3 text-slate-400"
              />
            </div>
          </div>

          <div className="mt-5">
            <PerformanceChart data={report?.chart ?? []} />
          </div>

          <p className="mt-3 border-t border-slate-100 pt-3 text-[10px] leading-5 text-slate-400">
            “Sent” means WhatsApp accepted the message. Delivered and read
            receipts are not tracked. Dates use India time.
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

          {!whatsapp ? (
            <div className="relative mt-6 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-xs text-slate-500">
              {whatsappFailed ? (
                <>
                  <AlertTriangle size={17} className="text-amber-600" />
                  Could not check the WhatsApp account.
                </>
              ) : (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Checking with Meta...
                </>
              )}
            </div>
          ) : (
            <>
              <div
                className={`relative mt-6 rounded-2xl border p-4 ${
                  whatsappReady
                    ? "border-emerald-100 bg-emerald-50/70"
                    : "border-amber-100 bg-amber-50/70"
                }`}
              >
                <div className="flex items-center gap-2">
                  {whatsappReady ? (
                    <CircleCheck size={17} className="text-emerald-600" />
                  ) : (
                    <CircleDashed size={17} className="text-amber-600" />
                  )}
                  <span
                    className={`text-xs font-semibold ${
                      whatsappReady ? "text-emerald-900" : "text-amber-900"
                    }`}
                  >
                    {whatsappReady ? "Connected" : "Setup required"}
                  </span>
                </div>
                <p
                  className={`mt-2 text-[11px] leading-5 ${
                    whatsappReady ? "text-emerald-800/80" : "text-amber-800/80"
                  }`}
                >
                  {whatsappReady
                    ? `${whatsapp.meta.phone?.verifiedName ?? "Your account"} is ready to send campaigns.`
                    : (issues[0]?.detail ??
                      "Connect your WhatsApp Business Account before sending campaigns.")}
                </p>
              </div>

              <div className="relative mt-5 space-y-4">
                {[
                  { label: "Business account", check: checkOf("waba") },
                  { label: "Phone number", check: checkOf("phone") },
                  { label: "Message templates", check: checkOf("templates") },
                ].map((item) => {
                  const status = item.check?.status ?? "NOT_CONNECTED";

                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-[11px] text-slate-500">{item.label}</span>
                      <span
                        className={`text-[10px] font-semibold ${
                          status === "CONNECTED"
                            ? "text-emerald-600"
                            : status === "ACTION_REQUIRED"
                              ? "text-amber-600"
                              : "text-slate-400"
                        }`}
                      >
                        {status === "CONNECTED"
                          ? "Connected"
                          : status === "ACTION_REQUIRED"
                            ? "Action required"
                            : "Not connected"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <div className="relative mt-auto pt-6">
            <Link
              href="/admin/whatsapp"
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0A1730] text-xs font-semibold text-white transition hover:bg-blue-950"
            >
              {whatsappReady ? "View integration" : "Configure integration"}
              <ArrowRight size={15} />
            </Link>
            <p className="mt-3 text-center text-[9px] text-slate-400">
              Checked live with Meta when this page opens.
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
                Your latest campaigns and how they performed
              </p>
            </div>
            <Link
              href="/admin/campaigns"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 transition hover:text-blue-700"
            >
              View all <ArrowRight size={13} />
            </Link>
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
                    Success
                  </th>
                  <th className="px-5 py-3 text-right text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:px-6">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recent.slice(0, 5).map((campaign) => {
                  const attempted = campaign.sentCount + campaign.failedCount;
                  const rate =
                    attempted > 0 ? Math.round((campaign.sentCount / attempted) * 100) : null;

                  return (
                    <tr
                      key={campaign.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4 sm:px-6">
                        <Link
                          href={`/admin/campaigns/${campaign.id}`}
                          className="flex items-center gap-3"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <MessageCircle size={16} />
                          </div>
                          <div>
                            <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800 hover:text-blue-700">
                              {campaign.campaignName}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-400">
                              {campaign.template?.name ?? "—"}
                            </p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-[11px] font-medium text-slate-600">
                          {campaign.totalRecipients > 0
                            ? formatNumber(campaign.totalRecipients)
                            : "—"}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {segmentLabel(campaign.audienceSegment)}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        {rate !== null ? (
                          <>
                            <p className="text-[11px] font-semibold text-slate-700">
                              {rate}%
                            </p>
                            <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-blue-600"
                                style={{ width: `${rate}%` }}
                              />
                            </div>
                          </>
                        ) : (
                          <span className="text-[11px] text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right sm:px-6">
                        <CampaignStatusBadge status={campaign.status} />
                      </td>
                    </tr>
                  );
                })}

                {recent.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <p className="text-sm font-semibold text-slate-700">
                        No campaigns yet
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Create your first campaign to see results here.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
            <p className="text-[10px] text-slate-400">
              {campaignStats
                ? `${formatNumber(campaignStats.totalCampaigns)} campaign${campaignStats.totalCampaigns !== 1 ? "s" : ""} in total`
                : ""}
            </p>
            <Link
              href="/admin/campaigns/create"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              <Plus size={13} />
              New campaign
            </Link>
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
                Latest campaign events
              </p>
            </div>
            {activities.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllActivity((value) => !value)}
                className="rounded-lg px-2.5 py-1.5 text-[10px] font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                {showAllActivity ? "Show less" : "Show more"}
              </button>
            )}
          </div>

          {activities.length === 0 ? (
            <p className="mt-6 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
              Activity appears here as you create and send campaigns.
            </p>
          ) : (
            <div className="relative mt-6 space-y-6">
              <div className="absolute bottom-6 left-[17px] top-5 w-px bg-slate-100" />

              {visibleActivities.map((activity) => {
                const style =
                  activity.kind === "created"
                    ? { Icon: FileText, color: "bg-blue-50 text-blue-600" }
                    : activity.kind === "started"
                      ? { Icon: Send, color: "bg-violet-50 text-violet-600" }
                      : activity.kind === "completed"
                        ? { Icon: CircleCheck, color: "bg-emerald-50 text-emerald-600" }
                        : activity.kind === "failed"
                          ? { Icon: AlertTriangle, color: "bg-rose-50 text-rose-600" }
                          : { Icon: ShieldCheck, color: "bg-slate-100 text-slate-500" };

                const Icon = style.Icon;

                return (
                  <div key={activity.key} className="relative flex gap-3.5">
                    <div
                      className={`relative z-10 flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-xl ring-4 ring-white ${style.color}`}
                    >
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-[11px] font-semibold text-slate-800">
                        {activity.title}
                      </p>
                      <p className="mt-1 truncate text-[10px] leading-5 text-slate-400">
                        {activity.detail}
                      </p>
                      <p className="mt-2 flex items-center gap-1 text-[9px] text-slate-400">
                        <Clock3 size={11} />
                        {timeAgo(activity.at)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 border-t border-slate-100 pt-4">
            <Link
              href="/admin/reports"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-[11px] font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700"
            >
              View campaign reports
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section>
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-slate-900">Quick access</h2>
          <p className="mt-1 text-[10px] text-slate-400">
            Shortcuts for your everyday workflow
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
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
              </Link>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-5 text-[10px] text-slate-400 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Aarya Loans Solution Pvt. Ltd.</p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={12} />
            Internal workspace
          </span>
          <span>Live campaign data</span>
        </div>
      </footer>
    </div>
  );
}