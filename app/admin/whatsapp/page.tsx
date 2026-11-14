// "use client";

// import { useState } from "react";
// import {
//   Activity,
//   AlertCircle,
//   ArrowDownRight,
//   ArrowUpRight,
//   BadgeCheck,
//   Bell,
//   Check,
//   CheckCircle2,
//   ChevronDown,
//   ChevronRight,
//   CircleHelp,
//   Clipboard,
//   Cloud,
//   ExternalLink,
//   Eye,
//   EyeOff,
//   FileText,
//   Globe2,
//   Link2,
//   LockKeyhole,
//   MessageCircle,
//   MoreHorizontal,
//   Phone,
//   RefreshCw,
//   Settings2,
//   ShieldCheck,
//   Smartphone,
//   Webhook,
//   XCircle,
//   Zap,
// } from "lucide-react";

// type AccountStatus = "Connected" | "Action required" | "Not connected";

// const initialAccount = {
//   businessName: "Aarya Loans Solution Pvt. Ltd.",
//   displayName: "Aarya Loans Solution",
//   phone: "+91 77383 04999",
//   phoneNumberId: "1479220138598472",
//   wabaId: "2168806684064550",
//   businessId: "",
//   quality: "—",
//   messagingLimit: "Not available",
//   platform: "WhatsApp Cloud API",
//   timezone: "Asia/Kolkata",
//   webhookUrl: "",
// };

// const initialChecks = [
//   {
//     title: "Meta Business Portfolio",
//     description: "Business portfolio and permissions",
//     status: "Action required" as AccountStatus,
//     icon: ShieldCheck,
//   },
//   {
//     title: "WhatsApp Business Account",
//     description: "WABA ownership and access",
//     status: "Action required" as AccountStatus,
//     icon: MessageCircle,
//   },
//   {
//     title: "Phone number registration",
//     description: "Cloud API registration and PIN",
//     status: "Action required" as AccountStatus,
//     icon: Smartphone,
//   },
//   {
//     title: "Webhook configuration",
//     description: "Incoming messages and delivery events",
//     status: "Not connected" as AccountStatus,
//     icon: Webhook,
//   },
// ];

// const overviewStats = [
//   {
//     label: "Messages sent",
//     value: "—",
//     note: "Awaiting API connection",
//     icon: ArrowUpRight,
//   },
//   {
//     label: "Messages delivered",
//     value: "—",
//     note: "Awaiting API connection",
//     icon: CheckCircle2,
//   },
//   {
//     label: "Messages received",
//     value: "—",
//     note: "Awaiting API connection",
//     icon: ArrowDownRight,
//   },
//   {
//     label: "Account quality",
//     value: "Unknown",
//     note: "Not synced with Meta",
//     icon: Activity,
//   },
// ];

// function StatusPill({ status }: { status: AccountStatus }) {
//   const styles: Record<AccountStatus, string> = {
//     Connected: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//     "Action required": "bg-amber-50 text-amber-700 ring-amber-200",
//     "Not connected": "bg-slate-100 text-slate-600 ring-slate-200",
//   };

//   const Icon =
//     status === "Connected"
//       ? CheckCircle2
//       : status === "Action required"
//         ? AlertCircle
//         : XCircle;

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}
//     >
//       <Icon size={13} />
//       {status}
//     </span>
//   );
// }

// function SectionHeading({
//   eyebrow,
//   title,
//   description,
//   icon: Icon,
// }: {
//   eyebrow?: string;
//   title: string;
//   description?: string;
//   icon?: React.ElementType;
// }) {
//   return (
//     <div className="flex items-start gap-3">
//       {Icon && (
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm">
//           <Icon size={19} />
//         </div>
//       )}
//       <div>
//         {eyebrow && (
//           <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
//             {eyebrow}
//           </p>
//         )}
//         <h2 className="text-base font-bold tracking-tight text-slate-900">
//           {title}
//         </h2>
//         {description && (
//           <p className="mt-1 text-sm leading-5 text-slate-500">
//             {description}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// function CopyButton({ value, label }: { value: string; label: string }) {
//   const [copied, setCopied] = useState(false);

//   async function copyValue() {
//     if (!value) return;
//     try {
//       await navigator.clipboard.writeText(value);
//       setCopied(true);
//       window.setTimeout(() => setCopied(false), 1600);
//     } catch {
//       setCopied(false);
//     }
//   }

//   return (
//     <button
//       type="button"
//       onClick={copyValue}
//       disabled={!value}
//       aria-label={`Copy ${label}`}
//       className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
//     >
//       {copied ? (
//         <Check size={15} className="text-emerald-600" />
//       ) : (
//         <Clipboard size={15} />
//       )}
//     </button>
//   );
// }

// export default function WhatsAppAccountPage() {
//   const [account, setAccount] = useState(initialAccount);
//   const [checks, setChecks] = useState(initialChecks);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showSettings, setShowSettings] = useState(false);
//   const [showWebhook, setShowWebhook] = useState(false);
//   const [notice, setNotice] = useState("");
//   const [webhookUrl, setWebhookUrl] = useState("");
//   const [verifyToken, setVerifyToken] = useState("");
//   const [savedWebhook, setSavedWebhook] = useState(false);

//   const connectedCount = checks.filter(
//     (item) => item.status === "Connected"
//   ).length;

//   function updateCheck(index: number, status: AccountStatus) {
//     setChecks((current) =>
//       current.map((item, i) => (i === index ? { ...item, status } : item))
//     );
//   }

//   function saveWebhook() {
//     if (!webhookUrl.trim() || !verifyToken.trim()) {
//       setNotice("Enter both the webhook callback URL and verify token.");
//       return;
//     }

//     if (!webhookUrl.startsWith("https://")) {
//       setNotice("The webhook callback URL must use HTTPS.");
//       return;
//     }

//     setAccount((current) => ({ ...current, webhookUrl }));
//     setSavedWebhook(true);
//     setNotice(
//       "Webhook details saved in this page's temporary state. Server-side verification and Meta subscription are still required."
//     );
//     setShowWebhook(false);
//   }

//   return (
//     <main className="min-h-screen bg-[#f6f8fc] text-slate-900">
//       <div className="mx-auto max-w-[1600px] space-y-6 py-4 sm:py-6 lg:py-8">
//         {/* Page header */}
//         <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
//           <div>
//             <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
//               <span>Admin</span>
//               <ChevronRight size={13} />
//               <span>Integrations</span>
//               <ChevronRight size={13} />
//               <span className="text-slate-800">WhatsApp account</span>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f9ef] text-[#15975b] ring-1 ring-emerald-100">
//                 <MessageCircle size={26} />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
//                   WhatsApp account
//                 </h1>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Manage your Meta Business connection and messaging
//                   infrastructure.
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-wrap items-center gap-2">
//             <button
//               onClick={() =>
//                 setNotice(
//                   "Refresh is a UI placeholder. Connect a secure server-side Meta API status endpoint to retrieve live account data."
//                 )
//               }
//               className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
//             >
//               <RefreshCw size={15} />
//               Refresh status
//             </button>
//             <button
//               onClick={() => setShowSettings((value) => !value)}
//               className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
//             >
//               <Settings2 size={16} />
//               Account settings
//               <ChevronDown size={14} />
//             </button>
//           </div>
//         </div>

//         {notice && (
//           <div className="flex items-start justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
//             <div className="flex gap-2">
//               <CircleHelp size={18} className="mt-0.5 shrink-0" />
//               <p>{notice}</p>
//             </div>
//             <button
//               onClick={() => setNotice("")}
//               className="shrink-0 rounded-md p-1 hover:bg-blue-100"
//               aria-label="Dismiss notice"
//             >
//               <XCircle size={16} />
//             </button>
//           </div>
//         )}

//         {showSettings && (
//           <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//               <div>
//                 <h2 className="font-bold text-slate-900">Account settings</h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Configure display preferences and account details.
//                 </p>
//               </div>
//               <button
//                 onClick={() => {
//                   setShowWebhook(true);
//                   setShowSettings(false);
//                 }}
//                 className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
//               >
//                 <Webhook size={16} />
//                 Configure webhook
//               </button>
//             </div>

//             <div className="mt-5 grid gap-4 sm:grid-cols-2">
//               <label className="space-y-1.5 text-sm">
//                 <span className="font-semibold text-slate-700">
//                   Display name
//                 </span>
//                 <input
//                   value={account.displayName}
//                   onChange={(event) =>
//                     setAccount({
//                       ...account,
//                       displayName: event.target.value,
//                     })
//                   }
//                   className="h-11 w-full rounded-xl border border-slate-200 px-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//                 />
//               </label>

//               <label className="space-y-1.5 text-sm">
//                 <span className="font-semibold text-slate-700">Timezone</span>
//                 <select
//                   value={account.timezone}
//                   onChange={(event) =>
//                     setAccount({ ...account, timezone: event.target.value })
//                   }
//                   className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//                 >
//                   <option value="Asia/Kolkata">
//                     India Standard Time (Asia/Kolkata)
//                   </option>
//                   <option value="UTC">UTC</option>
//                   <option value="Europe/Berlin">Europe/Berlin</option>
//                 </select>
//               </label>
//             </div>
//             <p className="mt-3 text-xs text-slate-400">
//               Display preferences are temporary until connected to your
//               application settings API.
//             </p>
//           </section>
//         )}

//         {/* Demo warning */}
//         <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
//             <AlertCircle size={20} />
//           </div>
//           <div className="flex-1">
//             <p className="text-sm font-bold text-amber-950">
//               Setup requires attention
//             </p>
//             <p className="mt-1 text-sm leading-5 text-amber-900/80">
//               The account details below are configuration references, not
//               live-verified Meta data. Confirm the correct WABA ownership
//               before attempting phone registration again.
//             </p>
//           </div>
//           <button
//             onClick={() =>
//               setNotice(
//                 "Open Meta Business Settings and WhatsApp Manager to verify which WABA currently owns the phone number. Do not retry registration against both WABAs."
//               )
//             }
//             className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-amber-900 hover:bg-amber-100"
//           >
//             Review setup
//             <ChevronRight size={15} />
//           </button>
//         </div>

//         {/* Account identity card */}
//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
//               <SectionHeading
//                 eyebrow="Business integration"
//                 title="Connected account details"
//                 description="Business identity and WhatsApp Cloud API configuration."
//                 icon={Globe2}
//               />
//               <StatusPill status="Action required" />
//             </div>
//           </div>

//           <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
//             <div className="p-5 sm:p-6">
//               <div className="flex items-center gap-4">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg shadow-emerald-900/10">
//                   <MessageCircle size={29} />
//                 </div>
//                 <div className="min-w-0">
//                   <h3 className="truncate text-lg font-bold text-slate-950">
//                     {account.displayName}
//                   </h3>
//                   <p className="mt-1 text-sm text-slate-500">
//                     {account.businessName}
//                   </p>
//                   <div className="mt-2 flex flex-wrap gap-2">
//                     <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
//                       {account.platform}
//                     </span>
//                     <span className="rounded-md bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700">
//                       Production configuration
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-7 space-y-4">
//                 <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
//                   <div className="flex items-center gap-3">
//                     <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
//                       <Phone size={17} />
//                     </div>
//                     <div>
//                       <p className="text-xs text-slate-500">
//                         WhatsApp phone number
//                       </p>
//                       <p className="mt-1 text-sm font-bold text-slate-900">
//                         {account.phone}
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() =>
//                       setNotice(
//                         "Phone number changes must be verified against the phone number registered in WhatsApp Manager."
//                       )
//                     }
//                     className="text-xs font-semibold text-blue-600 hover:text-blue-800"
//                   >
//                     Verify number
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
//                       <Cloud size={17} />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="text-xs text-slate-500">
//                         Phone Number ID
//                       </p>
//                       <p className="mt-1 break-all font-mono text-xs font-semibold text-slate-800">
//                         {account.phoneNumberId}
//                       </p>
//                     </div>
//                   </div>
//                   <CopyButton
//                     value={account.phoneNumberId}
//                     label="phone number ID"
//                   />
//                 </div>

//                 <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
//                       <Link2 size={17} />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="text-xs text-slate-500">
//                         WhatsApp Business Account ID
//                       </p>
//                       <p className="mt-1 break-all font-mono text-xs font-semibold text-slate-800">
//                         {account.wabaId}
//                       </p>
//                     </div>
//                   </div>
//                   <CopyButton value={account.wabaId} label="WABA ID" />
//                 </div>

//                 <div className="flex items-center justify-between gap-4">
//                   <div className="flex items-center gap-3">
//                     <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
//                       <LockKeyhole size={17} />
//                     </div>
//                     <div>
//                       <p className="text-xs text-slate-500">
//                         Access token
//                       </p>
//                       <p className="mt-1 text-sm font-semibold text-slate-700">
//                         Managed server-side
//                       </p>
//                     </div>
//                   </div>
//                   <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
//                     <ShieldCheck size={14} />
//                     Protected
//                   </span>
//                 </div>
//               </div>

//               <button
//                 onClick={() => setShowDetails((value) => !value)}
//                 className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
//               >
//                 {showDetails ? <EyeOff size={15} /> : <Eye size={15} />}
//                 {showDetails ? "Hide advanced details" : "View advanced details"}
//               </button>

//               {showDetails && (
//                 <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4">
//                   <div>
//                     <p className="text-xs text-slate-500">
//                       Business Manager ID
//                     </p>
//                     <p className="mt-1 font-mono text-sm text-slate-800">
//                       {account.businessId || "Not configured"}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-slate-500">Webhook callback</p>
//                     <p className="mt-1 break-all text-sm text-slate-800">
//                       {account.webhookUrl || "Not configured"}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-slate-500">Account timezone</p>
//                     <p className="mt-1 text-sm text-slate-800">
//                       {account.timezone}
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-6 lg:border-l lg:border-t-0">
//               <h3 className="font-bold text-slate-900">Connection overview</h3>
//               <p className="mt-1 text-sm text-slate-500">
//                 Integration readiness checklist
//               </p>

//               <div className="mt-5 space-y-3">
//                 {checks.map((item, index) => {
//                   const Icon = item.icon;
//                   return (
//                     <div
//                       key={item.title}
//                       className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
//                     >
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
//                         <Icon size={17} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <p className="text-sm font-bold text-slate-800">
//                           {item.title}
//                         </p>
//                         <p className="mt-1 text-xs leading-5 text-slate-500">
//                           {item.description}
//                         </p>
//                         <div className="mt-2">
//                           <StatusPill status={item.status} />
//                         </div>
//                       </div>
//                       {item.status !== "Connected" && (
//                         <button
//                           onClick={() =>
//                             setNotice(
//                               index === 2
//                                 ? "Before registering, confirm the phone number belongs to the selected WABA. Registration requires the correct Phone Number ID and a valid 6-digit PIN. Keep access tokens on the server."
//                                 : index === 3
//                                   ? "Configure an HTTPS callback endpoint on your server, implement Meta's verification challenge and signature validation, then subscribe the WABA to webhook events."
//                                   : "Verify the business and WABA permissions in Meta Business Settings before changing registration or account configuration."
//                             )
//                           }
//                           aria-label={`Review ${item.title}`}
//                           className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
//                         >
//                           <ChevronRight size={17} />
//                         </button>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>

//               <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
//                 <div className="flex gap-2.5">
//                   <CircleHelp
//                     size={18}
//                     className="mt-0.5 shrink-0 text-blue-600"
//                   />
//                   <div>
//                     <p className="text-sm font-bold text-blue-950">
//                       Recommended next step
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-blue-900/80">
//                       Resolve WABA ownership and phone registration before
//                       enabling campaign sending.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Metrics */}
//         <section>
//           <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
//             <div>
//               <h2 className="text-base font-bold text-slate-900">
//                 Messaging overview
//               </h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Live usage metrics will appear after API integration.
//               </p>
//             </div>
//             <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
//               <Activity size={14} />
//               No live data
//             </span>
//           </div>

//           <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//             {overviewStats.map((stat) => {
//               const Icon = stat.icon;
//               return (
//                 <div
//                   key={stat.label}
//                   className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//                 >
//                   <div className="flex items-start justify-between">
//                     <p className="text-sm font-medium text-slate-500">
//                       {stat.label}
//                     </p>
//                     <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
//                       <Icon size={18} />
//                     </div>
//                   </div>
//                   <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
//                     {stat.value}
//                   </p>
//                   <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* Setup checklist and tools */}
//         <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
//           <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//             <div className="flex items-start justify-between gap-3">
//               <SectionHeading
//                 eyebrow="Get started"
//                 title="Complete your WhatsApp setup"
//                 description="Work through these steps before activating campaigns."
//                 icon={Zap}
//               />
//               <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-bold text-slate-600">
//                 {connectedCount}/{checks.length}
//               </span>
//             </div>

//             <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
//               <div
//                 className="h-full rounded-full bg-blue-600 transition-all"
//                 style={{
//                   width: `${(connectedCount / checks.length) * 100}%`,
//                 }}
//               />
//             </div>

//             <div className="mt-5 divide-y divide-slate-100">
//               {[
//                 {
//                   number: "01",
//                   title: "Verify business ownership",
//                   description:
//                     "Confirm the business portfolio and correct WABA access.",
//                   done: checks[0].status === "Connected",
//                   action: () =>
//                     setNotice(
//                       "Verify business ownership in Meta Business Settings and WhatsApp Manager."
//                     ),
//                 },
//                 {
//                   number: "02",
//                   title: "Register the phone number",
//                   description:
//                     "Confirm number ownership and complete Cloud API registration.",
//                   done: checks[2].status === "Connected",
//                   action: () =>
//                     setNotice(
//                       "Confirm the correct WABA and Phone Number ID first. Then use a secure server-side registration flow with the required PIN."
//                     ),
//                 },
//                 {
//                   number: "03",
//                   title: "Configure webhooks",
//                   description:
//                     "Receive delivery, read, failure and inbound message events.",
//                   done: checks[3].status === "Connected",
//                   action: () => setShowWebhook(true),
//                 },
//                 {
//                   number: "04",
//                   title: "Review templates and consent",
//                   description:
//                     "Use approved templates and contact records with valid opt-in.",
//                   done: false,
//                   action: () =>
//                     setNotice(
//                       "Check template approval in WhatsApp Manager and verify each campaign recipient has valid consent. Honor opt-outs."
//                     ),
//                 },
//               ].map((step) => (
//                 <div
//                   key={step.number}
//                   className="flex items-start gap-3 py-4 first:pt-5 last:pb-0"
//                 >
//                   <div
//                     className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
//                       step.done
//                         ? "bg-emerald-100 text-emerald-700"
//                         : "bg-slate-100 text-slate-500"
//                     }`}
//                   >
//                     {step.done ? <Check size={17} /> : step.number}
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="text-sm font-bold text-slate-900">
//                       {step.title}
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-slate-500">
//                       {step.description}
//                     </p>
//                   </div>
//                   <button
//                     onClick={step.action}
//                     className="mt-1 shrink-0 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
//                     aria-label={`Open ${step.title}`}
//                   >
//                     <ChevronRight size={17} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </section>

//           <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//             <SectionHeading
//               eyebrow="Developer tools"
//               title="Integration resources"
//               description="Useful links for operating your WhatsApp connection."
//               icon={Settings2}
//             />

//             <div className="mt-5 space-y-3">
//               {[
//                 {
//                   title: "Meta for Developers",
//                   description: "App settings, permissions and API configuration",
//                   icon: Cloud,
//                   url: "https://developers.facebook.com/",
//                 },
//                 {
//                   title: "WhatsApp Manager",
//                   description: "Phone numbers, quality and messaging limits",
//                   icon: Smartphone,
//                   url: "https://business.facebook.com/",
//                 },
//                 {
//                   title: "Message templates",
//                   description: "Review and manage approved templates",
//                   icon: FileText,
//                   url: "https://business.facebook.com/",
//                 },
//                 {
//                   title: "Cloud API documentation",
//                   description: "API reference and webhook setup",
//                   icon: CircleHelp,
//                   url: "https://developers.facebook.com/docs/whatsapp/cloud-api/",
//                 },
//               ].map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <a
//                     key={item.title}
//                     href={item.url}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="group flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-blue-200 hover:bg-blue-50/50"
//                   >
//                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-blue-100 group-hover:text-blue-700">
//                       <Icon size={18} />
//                     </div>
//                     <div className="min-w-0 flex-1">
//                       <p className="text-sm font-bold text-slate-800">
//                         {item.title}
//                       </p>
//                       <p className="mt-1 text-xs leading-5 text-slate-500">
//                         {item.description}
//                       </p>
//                     </div>
//                     <ExternalLink
//                       size={15}
//                       className="shrink-0 text-slate-400 group-hover:text-blue-600"
//                     />
//                   </a>
//                 );
//               })}
//             </div>

//             <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
//               <div className="flex items-start gap-2.5">
//                 <LockKeyhole
//                   size={17}
//                   className="mt-0.5 shrink-0 text-slate-600"
//                 />
//                 <div>
//                   <p className="text-sm font-bold text-slate-800">
//                     Security reminder
//                   </p>
//                   <p className="mt-1 text-xs leading-5 text-slate-500">
//                     Store access tokens and app secrets in server-side
//                     environment variables or a secrets manager. Never expose
//                     them in client components or browser requests.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>

//         {/* Webhook status */}
//         <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//           <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//             <SectionHeading
//               eyebrow="Event delivery"
//               title="Webhook configuration"
//               description="Receive message status updates and inbound customer messages."
//               icon={Webhook}
//             />
//             <button
//               onClick={() => setShowWebhook((value) => !value)}
//               className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//             >
//               <Settings2 size={15} />
//               {showWebhook ? "Close configuration" : "Configure webhook"}
//             </button>
//           </div>

//           <div className="mt-5 grid gap-3 sm:grid-cols-3">
//             {[
//               {
//                 label: "Callback endpoint",
//                 value: account.webhookUrl || "Not configured",
//               },
//               {
//                 label: "Verification",
//                 value: savedWebhook ? "Details saved locally" : "Not verified",
//               },
//               {
//                 label: "Event subscription",
//                 value: "Not confirmed",
//               },
//             ].map((item) => (
//               <div
//                 key={item.label}
//                 className="rounded-xl border border-slate-200 bg-slate-50 p-4"
//               >
//                 <p className="text-xs font-medium text-slate-500">
//                   {item.label}
//                 </p>
//                 <p className="mt-2 break-all text-sm font-bold text-slate-800">
//                   {item.value}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {showWebhook && (
//             <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/40 p-4 sm:p-5">
//               <div className="mb-4">
//                 <h3 className="text-sm font-bold text-slate-900">
//                   Webhook details
//                 </h3>
//                 <p className="mt-1 text-xs leading-5 text-slate-500">
//                   These fields are kept in temporary page state only. This
//                   form does not register the callback with Meta.
//                 </p>
//               </div>

//               <div className="grid gap-4 md:grid-cols-2">
//                 <label className="space-y-1.5 text-sm">
//                   <span className="font-semibold text-slate-700">
//                     Callback URL
//                   </span>
//                   <input
//                     type="url"
//                     value={webhookUrl}
//                     onChange={(event) => setWebhookUrl(event.target.value)}
//                     placeholder="https://yourdomain.com/api/webhooks/whatsapp"
//                     className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//                   />
//                 </label>

//                 <label className="space-y-1.5 text-sm">
//                   <span className="font-semibold text-slate-700">
//                     Verify token
//                   </span>
//                   <input
//                     type="password"
//                     value={verifyToken}
//                     onChange={(event) => setVerifyToken(event.target.value)}
//                     placeholder="Enter your server-side verify token"
//                     className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
//                   />
//                 </label>
//               </div>

//               <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
//                 <button
//                   onClick={() => setShowWebhook(false)}
//                   className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={saveWebhook}
//                   className="h-10 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700"
//                 >
//                   Save details
//                 </button>
//               </div>
//             </div>
//           )}
//         </section>

//         {/* Footer */}
//         <div className="flex flex-col justify-between gap-2 border-t border-slate-200 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
//           <p>
//             Aarya Loans Solution · WhatsApp integration management
//           </p>
//           <div className="flex items-center gap-2">
//             <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
//             <span>Demo interface · Live API not connected</span>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clipboard,
  Cloud,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Globe2,
  Link2,
  LoaderCircle,
  LockKeyhole,
  MessageCircle,
  Phone,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Smartphone,
  Users,
  XCircle,
  Zap,
} from "lucide-react";

import { api } from "@/lib/api-client";
import { formatDateTime, formatNumber } from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type CheckStatus = "CONNECTED" | "ACTION_REQUIRED" | "NOT_CONNECTED";
type EnvState = "ok" | "missing" | "placeholder";

type AccountResponse = {
  configuration: {
    key: string;
    label: string;
    state: EnvState;
    optional: boolean;
    hint: string;
  }[];
  envReady: boolean;
  meta: {
    checkedAt: string;
    phone: {
      displayPhoneNumber: string | null;
      verifiedName: string | null;
      qualityRating: string | null;
      codeVerificationStatus: string | null;
      nameStatus: string | null;
      status: string | null;
      platformType: string | null;
      messagingLimitTier: string | null;
      throughput: string | null;
      accountMode: string | null;
    } | null;
    waba: {
      name: string | null;
      currency: string | null;
      accountReviewStatus: string | null;
      businessVerificationStatus: string | null;
    } | null;
    phoneBelongsToWaba: boolean | null;
    ids: {
      wabaId: string | null;
      phoneNumberId: string | null;
      apiVersion: string | null;
    };
  };
  checks: {
    key: string;
    title: string;
    description: string;
    status: CheckStatus;
    detail: string;
  }[];
  stats: {
    sent: number;
    failed: number;
    skipped: number;
    successRate: number | null;
    approvedTemplates: number;
    totalTemplates: number;
    optedInContacts: number;
    runningCampaigns: number;
  };
};

const CHECK_ICONS: Record<string, React.ElementType> = {
  config: LockKeyhole,
  connection: Cloud,
  waba: MessageCircle,
  phone: Smartphone,
  templates: FileText,
  consent: Users,
  scheduler: CalendarClock,
};

const TIER_LABELS: Record<string, string> = {
  TIER_50: "50 customers / 24 hours",
  TIER_250: "250 customers / 24 hours",
  TIER_1K: "1,000 customers / 24 hours",
  TIER_2K: "2,000 customers / 24 hours",
  TIER_10K: "10,000 customers / 24 hours",
  TIER_100K: "100,000 customers / 24 hours",
  TIER_UNLIMITED: "Unlimited",
};

const QUALITY: Record<string, { label: string; style: string }> = {
  GREEN: {
    label: "High",
    style: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  YELLOW: {
    label: "Medium",
    style: "bg-amber-50 text-amber-700 ring-amber-200",
  },
  RED: { label: "Low", style: "bg-rose-50 text-rose-700 ring-rose-200" },
  UNKNOWN: {
    label: "Unknown",
    style: "bg-slate-100 text-slate-600 ring-slate-200",
  },
};

const ENV_STYLES: Record<EnvState, { label: string; style: string }> = {
  ok: {
    label: "Configured",
    style: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  missing: {
    label: "Missing",
    style: "bg-rose-50 text-rose-700 ring-rose-200",
  },
  placeholder: {
    label: "Placeholder value",
    style: "bg-amber-50 text-amber-700 ring-amber-200",
  },
};

const prettify = (value: string | null | undefined) =>
  value
    ? value
        .replace(/_/g, " ")
        .toLowerCase()
        .replace(/^\w/, (c) => c.toUpperCase())
    : "—";

/* ------------------------------------------------------------------ */
/* Small components                                                    */
/* ------------------------------------------------------------------ */

function StatusPill({ status }: { status: CheckStatus }) {
  const styles: Record<CheckStatus, string> = {
    CONNECTED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    ACTION_REQUIRED: "bg-amber-50 text-amber-700 ring-amber-200",
    NOT_CONNECTED: "bg-slate-100 text-slate-600 ring-slate-200",
  };

  const labels: Record<CheckStatus, string> = {
    CONNECTED: "Connected",
    ACTION_REQUIRED: "Action required",
    NOT_CONNECTED: "Not connected",
  };

  const Icon =
    status === "CONNECTED"
      ? CheckCircle2
      : status === "ACTION_REQUIRED"
        ? AlertCircle
        : XCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}
    >
      <Icon size={13} />
      {labels[status]}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  icon: Icon,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  icon?: React.ElementType;
}) {
  return (
    <div className="flex items-start gap-3">
      {Icon && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm">
          <Icon size={19} />
        </div>
      )}
      <div>
        {eyebrow && (
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
            {eyebrow}
          </p>
        )}
        <h2 className="text-base font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
        )}
      </div>
    </div>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyValue}
      disabled={!value}
      aria-label={`Copy ${label}`}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
    >
      {copied ? (
        <Check size={15} className="text-emerald-600" />
      ) : (
        <Clipboard size={15} />
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function WhatsAppAccountPage() {
  const [data, setData] = useState<AccountResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const requestId = useRef(0);

  useEffect(() => {
    const id = ++requestId.current;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const res = await api<AccountResponse>("/api/admins/whatsapp/account");
        if (id !== requestId.current) return;
        setData(res);
      } catch (err) {
        if (id !== requestId.current) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to check the WhatsApp account.",
        );
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    }

    load();
  }, [reloadKey]);

  const refresh = () => setReloadKey((key) => key + 1);

  /* ------------------------------ loading ------------------------------ */

  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        {error ? (
          <div className="max-w-md text-center">
            <AlertCircle size={26} className="mx-auto text-rose-500" />
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Unable to check the WhatsApp account
            </p>
            <p className="mt-1 text-xs text-slate-500">{error}</p>
            <button
              type="button"
              onClick={refresh}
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
              Checking your WhatsApp account with Meta...
            </p>
          </div>
        )}
      </div>
    );
  }

  /* ------------------------------ derived ------------------------------ */

  const { meta, checks, stats, configuration } = data;
  const phone = meta.phone;
  const waba = meta.waba;

  const coreKeys = ["config", "connection", "waba", "phone"];
  const coreReady = coreKeys.every(
    (key) => checks.find((c) => c.key === key)?.status === "CONNECTED",
  );
  const connectedCount = checks.filter((c) => c.status === "CONNECTED").length;
  const issues = checks.filter((c) => c.status === "ACTION_REQUIRED");
  const getCheck = (key: string) => checks.find((c) => c.key === key);

  const overall: CheckStatus = coreReady
    ? "CONNECTED"
    : data.envReady
      ? "ACTION_REQUIRED"
      : "NOT_CONNECTED";

  const quality = QUALITY[phone?.qualityRating ?? "UNKNOWN"] ?? QUALITY.UNKNOWN;
  const tokenConfig = configuration.find((c) => c.key === "META_ACCESS_TOKEN");
  const tokenState = ENV_STYLES[tokenConfig?.state ?? "missing"];

  const steps = [
    {
      number: "01",
      title: "Add your Meta credentials",
      description: getCheck("config")?.detail ?? "",
      done: getCheck("config")?.status === "CONNECTED",
      href: null as string | null,
    },
    {
      number: "02",
      title: "Verify the WhatsApp account and number",
      description:
        getCheck("phone")?.status === "CONNECTED" &&
        getCheck("waba")?.status === "CONNECTED"
          ? "The account and phone number are connected."
          : ((getCheck("waba")?.status !== "CONNECTED"
              ? getCheck("waba")?.detail
              : getCheck("phone")?.detail) ?? ""),
      done:
        getCheck("phone")?.status === "CONNECTED" &&
        getCheck("waba")?.status === "CONNECTED",
      href: null as string | null,
    },
    {
      number: "03",
      title: "Sync approved templates",
      description: getCheck("templates")?.detail ?? "",
      done: getCheck("templates")?.status === "CONNECTED",
      href: "/admin/templates",
    },
    {
      number: "04",
      title: "Record contact consent",
      description: getCheck("consent")?.detail ?? "",
      done: getCheck("consent")?.status === "CONNECTED",
      href: "/admin/contacts",
    },
  ];

  /* -------------------------------- render ------------------------------ */

  return (
    <main className="min-h-screen bg-[#f6f8fc] text-slate-900">
      <div className="mx-auto max-w-[1600px] space-y-6 py-4 sm:py-6 lg:py-8">
        {/* Page header */}
        <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Admin</span>
              <ChevronRight size={13} />
              <span>Integrations</span>
              <ChevronRight size={13} />
              <span className="text-slate-800">WhatsApp account</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f9ef] text-[#15975b] ring-1 ring-emerald-100">
                <MessageCircle size={26} />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  WhatsApp account
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Live status of your Meta Business connection and messaging
                  setup.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh status
            </button>
            <a
              href="https://business.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Settings2 size={16} />
              Open Meta Business
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Status banner */}
        {coreReady ? (
          <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-emerald-950">
                WhatsApp is connected
              </p>
              <p className="mt-1 text-sm leading-5 text-emerald-900/80">
                Meta accepted your credentials and the phone number is ready.
                {issues.length > 0
                  ? ` ${issues.length} item${issues.length !== 1 ? "s" : ""} below still need attention before campaigns can send.`
                  : " You can create and send campaigns."}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <AlertCircle size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-amber-950">
                Setup requires attention
              </p>
              <p className="mt-1 text-sm leading-5 text-amber-900/80">
                {issues[0]?.detail ??
                  "Add your Meta credentials to the .env file to connect WhatsApp."}
              </p>
            </div>
          </div>
        )}

        <div
          className={`space-y-6 transition-opacity ${loading ? "opacity-60" : ""}`}
        >
          {/* Account identity card */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <SectionHeading
                  eyebrow="Business integration"
                  title="Connected account details"
                  description="Live details read from your WhatsApp Cloud API account."
                  icon={Globe2}
                />
                <StatusPill status={overall} />
              </div>
            </div>

            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg shadow-emerald-900/10">
                    <MessageCircle size={29} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold text-slate-950">
                      {phone?.verifiedName ?? "WhatsApp Business"}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {waba?.name ?? "Business account not connected"}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                        {phone?.platformType
                          ? prettify(phone.platformType)
                          : "WhatsApp Cloud API"}
                      </span>
                      {phone?.accountMode && (
                        <span
                          className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                            phone.accountMode === "LIVE"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {phone.accountMode === "LIVE" ? "Live" : "Sandbox"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                        <Phone size={17} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">
                          WhatsApp phone number
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          {phone?.displayPhoneNumber ?? "Not available"}
                        </p>
                      </div>
                    </div>
                    {phone?.codeVerificationStatus && (
                      <span className="text-xs font-semibold text-slate-500">
                        {prettify(phone.codeVerificationStatus)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                        <Cloud size={17} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">
                          Phone Number ID
                        </p>
                        <p className="mt-1 break-all font-mono text-xs font-semibold text-slate-800">
                          {meta.ids.phoneNumberId ?? "Not configured"}
                        </p>
                      </div>
                    </div>
                    <CopyButton
                      value={meta.ids.phoneNumberId ?? ""}
                      label="phone number ID"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                        <Link2 size={17} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">
                          WhatsApp Business Account ID
                        </p>
                        <p className="mt-1 break-all font-mono text-xs font-semibold text-slate-800">
                          {meta.ids.wabaId ?? "Not configured"}
                        </p>
                      </div>
                    </div>
                    <CopyButton value={meta.ids.wabaId ?? ""} label="WABA ID" />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                        <LockKeyhole size={17} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Access token</p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          Managed server-side
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${tokenState.style}`}
                    >
                      <ShieldCheck size={13} />
                      {tokenState.label}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDetails((value) => !value)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  {showDetails ? <EyeOff size={15} /> : <Eye size={15} />}
                  {showDetails
                    ? "Hide advanced details"
                    : "View advanced details"}
                </button>

                {showDetails && (
                  <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                    {[
                      ["Graph API version", meta.ids.apiVersion ?? "—"],
                      ["Name review", prettify(phone?.nameStatus)],
                      ["Number status", prettify(phone?.status)],
                      ["Throughput", prettify(phone?.throughput)],
                      ["Billing currency", waba?.currency ?? "—"],
                      [
                        "Business verification",
                        prettify(waba?.businessVerificationStatus),
                      ],
                      ["Account review", prettify(waba?.accountReviewStatus)],
                      [
                        "Number belongs to account",
                        meta.phoneBelongsToWaba === null
                          ? "—"
                          : meta.phoneBelongsToWaba
                            ? "Yes"
                            : "No",
                      ],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <p className="text-xs text-slate-500">{label}</p>
                        <p className="mt-1 text-sm font-medium text-slate-800">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-6 lg:border-l lg:border-t-0">
                <h3 className="font-bold text-slate-900">
                  Connection overview
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Checked {formatDateTime(meta.checkedAt)}
                </p>

                <div className="mt-5 space-y-3">
                  {checks.map((item) => {
                    const Icon = CHECK_ICONS[item.key] ?? Settings2;

                    return (
                      <div
                        key={item.key}
                        className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                          <Icon size={17} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-slate-800">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {item.detail}
                          </p>
                          <div className="mt-2">
                            <StatusPill status={item.status} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Metrics */}
          <section>
            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Messaging overview
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Results from the last 30 days.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Activity size={14} />
                {stats.runningCampaigns > 0
                  ? `${stats.runningCampaigns} campaign${stats.runningCampaigns !== 1 ? "s" : ""} sending now`
                  : "No campaign sending right now"}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Messages sent
                  </p>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
                <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                  {formatNumber(stats.sent)}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Accepted by WhatsApp
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-slate-500">Failed</p>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <AlertCircle size={18} />
                  </div>
                </div>
                <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                  {formatNumber(stats.failed)}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {formatNumber(stats.skipped)} more skipped (not eligible)
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Success rate
                  </p>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={18} />
                  </div>
                </div>
                <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                  {stats.successRate === null ? "—" : `${stats.successRate}%`}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Sent out of all attempts
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Account quality
                  </p>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <Activity size={18} />
                  </div>
                </div>
                <p className="mt-4">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-bold ring-1 ring-inset ${quality.style}`}
                  >
                    {quality.label}
                  </span>
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {phone?.messagingLimitTier
                    ? `Limit: ${TIER_LABELS[phone.messagingLimitTier] ?? phone.messagingLimitTier}`
                    : "Reported by Meta"}
                </p>
              </div>
            </div>
          </section>

          {/* Setup checklist and tools */}
          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <SectionHeading
                  eyebrow="Get started"
                  title="Complete your WhatsApp setup"
                  description="Work through these steps before sending campaigns."
                  icon={Zap}
                />
                <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-bold text-slate-600">
                  {steps.filter((s) => s.done).length}/{steps.length}
                </span>
              </div>

              <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{
                    width: `${(steps.filter((s) => s.done).length / steps.length) * 100}%`,
                  }}
                />
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex items-start gap-3 py-4 first:pt-5 last:pb-0"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                        step.done
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {step.done ? <Check size={17} /> : step.number}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                    {step.href && !step.done && (
                      <Link
                        href={step.href}
                        className="mt-1 shrink-0 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
                        aria-label={`Open ${step.title}`}
                      >
                        <ChevronRight size={17} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                eyebrow="Developer tools"
                title="Integration resources"
                description="Useful links for operating your WhatsApp connection."
                icon={Settings2}
              />

              <div className="mt-5 space-y-3">
                {[
                  {
                    title: "Meta for Developers",
                    description:
                      "App settings, permissions and API configuration",
                    icon: Cloud,
                    url: "https://developers.facebook.com/",
                  },
                  {
                    title: "WhatsApp Manager",
                    description: "Phone numbers, quality and messaging limits",
                    icon: Smartphone,
                    url: "https://business.facebook.com/",
                  },
                  {
                    title: "Message templates",
                    description: "Create templates and check approval",
                    icon: FileText,
                    url: "https://business.facebook.com/wa/manage/message-templates/",
                  },
                  {
                    title: "Cloud API documentation",
                    description: "API reference and error codes",
                    icon: CircleHelp,
                    url: "https://developers.facebook.com/docs/whatsapp/cloud-api/",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.title}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-blue-200 hover:bg-blue-50/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-blue-100 group-hover:text-blue-700">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-800">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                      <ExternalLink
                        size={15}
                        className="shrink-0 text-slate-400 group-hover:text-blue-600"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start gap-2.5">
                  <LockKeyhole
                    size={17}
                    className="mt-0.5 shrink-0 text-slate-600"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Security reminder
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Access tokens stay in your server&apos;s environment
                      variables. This page never receives or shows them.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Server configuration */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              eyebrow="Environment"
              title="Server configuration"
              description="Whether each credential in your .env file is set. Values are never shown."
              icon={LockKeyhole}
            />

            <div className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200">
              {configuration.map((item) => {
                const state = ENV_STYLES[item.state];

                return (
                  <div
                    key={item.key}
                    className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-bold text-slate-800">
                        {item.key}
                        {item.optional && (
                          <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-slate-500">
                            optional
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.label} · {item.hint}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${state.style}`}
                    >
                      {state.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <CircleHelp size={17} className="mt-0.5 shrink-0 text-blue-600" />
              <div>
                <p className="text-sm font-bold text-blue-950">
                  Message status tracking
                </p>
                <p className="mt-1 text-xs leading-5 text-blue-900/80">
                  Campaign results show Sent when WhatsApp accepts a message and
                  Failed with the exact reason when it rejects one. Delivered
                  and read receipts are not tracked because the webhook is not
                  used. After changing the .env file, restart the server and
                  press Refresh status.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-2 border-t border-slate-200 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>Aarya Loans Solution · WhatsApp integration management</p>
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                coreReady ? "bg-emerald-500" : "bg-amber-400"
              }`}
            />
            <span>
              {connectedCount} of {checks.length} checks passing · live from
              Meta
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
