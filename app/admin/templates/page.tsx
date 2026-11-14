// "use client";

// import Link from "next/link";
// import { useMemo, useState } from "react";
// import {
//   ArrowDownUp,
//   ArrowRight,
//   ArrowUpRight,
//   BadgeCheck,
//   Check,
//   CheckCircle2,
//   ChevronDown,
//   Clock3,
//   Copy,
//   FileText,
//   Filter,
//   Globe2,
//   LayoutGrid,
//   List,
//   MessageCircle,
//   MoreHorizontal,
//   Plus,
//   Search,
//   Send,
//   ShieldCheck,
//   Sparkles,
//   Tag,
//   Trash2,
//   Users,
//   X,
//   Eye,
//   Pencil,
//   Smartphone,
//   AlertCircle,
//   MessageSquareText,
// } from "lucide-react";

// type TemplateStatus = "Approved" | "Pending" | "Rejected" | "Draft";
// type TemplateCategory = "Marketing" | "Utility" | "Authentication";

// type MessageTemplate = {
//   id: string;
//   name: string;
//   metaName: string;
//   category: TemplateCategory;
//   language: string;
//   status: TemplateStatus;
//   body: string;
//   variables: string[];
//   updated: string;
//   description: string;
//   header?: string;
//   footer?: string;
// };

// const initialTemplates: MessageTemplate[] = [
//   {
//     id: "1",
//     name: "Personal Loan Introduction",
//     metaName: "personal_loan_introduction",
//     category: "Marketing",
//     language: "English",
//     status: "Approved",
//     header: "Explore personal loan options",
//     body:
//       "Hello {{1}}, looking for a personal loan? Explore available options with Aarya Loans Solution. Eligibility and terms depend on your profile and lender policies. Learn more at {{2}}.",
//     variables: ["Customer name", "Website URL"],
//     footer: "Reply STOP to opt out.",
//     updated: "Oct 28, 2026",
//     description: "Introduce personal loan options to eligible, opted-in contacts.",
//   },
//   {
//     id: "2",
//     name: "Business Finance Outreach",
//     metaName: "business_finance_outreach",
//     category: "Marketing",
//     language: "English",
//     status: "Approved",
//     header: "Finance for your business",
//     body:
//       "Hello {{1}}, exploring financing for your business? Aarya Loans Solution can help you learn about available business finance options. View details: {{2}}.",
//     variables: ["Customer name", "Website URL"],
//     footer: "Reply STOP to opt out.",
//     updated: "Oct 27, 2026",
//     description: "Promote business finance information to relevant contacts.",
//   },
//   {
//     id: "3",
//     name: "Home Loan Information",
//     metaName: "home_loan_information",
//     category: "Marketing",
//     language: "English",
//     status: "Approved",
//     header: "Your home financing journey",
//     body:
//       "Hello {{1}}, planning to purchase a home? Explore home loan options with Aarya Loans Solution. Approval, rates and eligibility are subject to lender policies. Learn more: {{2}}.",
//     variables: ["Customer name", "Website URL"],
//     footer: "Reply STOP to opt out.",
//     updated: "Oct 25, 2026",
//     description: "Share home loan information with relevant prospects.",
//   },
//   {
//     id: "4",
//     name: "Enquiry Received",
//     metaName: "enquiry_received",
//     category: "Utility",
//     language: "English",
//     status: "Approved",
//     body:
//       "Hello {{1}}, we have received your enquiry regarding {{2}}. Our team will review your details and contact you if further information is required.",
//     variables: ["Customer name", "Loan product"],
//     footer: "Aarya Loans Solution",
//     updated: "Oct 24, 2026",
//     description: "Acknowledge an enquiry submitted by a customer.",
//   },
//   {
//     id: "5",
//     name: "Document Reminder",
//     metaName: "document_reminder",
//     category: "Utility",
//     language: "English",
//     status: "Pending",
//     body:
//       "Hello {{1}}, this is a reminder regarding the documents requested for your {{2}} enquiry. Please contact our team if you need assistance.",
//     variables: ["Customer name", "Loan product"],
//     footer: "Aarya Loans Solution",
//     updated: "Oct 28, 2026",
//     description: "Remind an existing applicant about requested documents.",
//   },
//   {
//     id: "6",
//     name: "Application Update",
//     metaName: "application_update",
//     category: "Utility",
//     language: "English",
//     status: "Draft",
//     body:
//       "Hello {{1}}, there is an update regarding your loan enquiry reference {{2}}. Please contact our team for further information.",
//     variables: ["Customer name", "Reference number"],
//     footer: "Aarya Loans Solution",
//     updated: "Oct 29, 2026",
//     description: "Provide a neutral update about an existing enquiry.",
//   },
//   {
//     id: "7",
//     name: "Festive Finance Campaign",
//     metaName: "festive_finance_campaign",
//     category: "Marketing",
//     language: "English",
//     status: "Rejected",
//     header: "Explore financing options",
//     body:
//       "Hello {{1}}, explore finance options with Aarya Loans Solution. Learn about eligibility and applicable terms before applying: {{2}}.",
//     variables: ["Customer name", "Website URL"],
//     footer: "Reply STOP to opt out.",
//     updated: "Oct 22, 2026",
//     description: "A marketing template that needs review before resubmission.",
//   },
//   {
//     id: "8",
//     name: "OTP Verification",
//     metaName: "otp_verification",
//     category: "Authentication",
//     language: "English",
//     status: "Approved",
//     body:
//       "Your verification code is {{1}}. Do not share this code with anyone.",
//     variables: ["One-time password"],
//     footer: "For your security",
//     updated: "Oct 20, 2026",
//     description: "Deliver a one-time verification code for authentication.",
//   },
// ];

// const statusStyles: Record<TemplateStatus, string> = {
//   Approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
//   Pending: "bg-amber-50 text-amber-700 ring-amber-600/15",
//   Rejected: "bg-rose-50 text-rose-700 ring-rose-600/15",
//   Draft: "bg-slate-100 text-slate-600 ring-slate-500/10",
// };

// const categoryStyles: Record<TemplateCategory, string> = {
//   Marketing: "bg-violet-50 text-violet-700",
//   Utility: "bg-blue-50 text-blue-700",
//   Authentication: "bg-orange-50 text-orange-700",
// };

// function StatusBadge({ status }: { status: TemplateStatus }) {
//   const Icon =
//     status === "Approved"
//       ? CheckCircle2
//       : status === "Pending"
//         ? Clock3
//         : status === "Rejected"
//           ? AlertCircle
//           : FileText;

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[status]}`}
//     >
//       <Icon size={13} />
//       {status}
//     </span>
//   );
// }

// function CategoryBadge({ category }: { category: TemplateCategory }) {
//   return (
//     <span
//       className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold ${categoryStyles[category]}`}
//     >
//       {category}
//     </span>
//   );
// }

// function StatCard({
//   label,
//   value,
//   note,
//   icon: Icon,
//   tone,
// }: {
//   label: string;
//   value: string;
//   note: string;
//   icon: typeof FileText;
//   tone: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <p className="text-sm font-medium text-slate-500">{label}</p>
//           <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
//             {value}
//           </p>
//         </div>
//         <div
//           className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}
//         >
//           <Icon size={20} />
//         </div>
//       </div>
//       <p className="mt-3 text-xs leading-5 text-slate-500">{note}</p>
//     </div>
//   );
// }

// export default function MessageTemplatesPage() {
//   const [templates, setTemplates] = useState(initialTemplates);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All statuses");
//   const [categoryFilter, setCategoryFilter] = useState("All categories");
//   const [languageFilter, setLanguageFilter] = useState("All languages");
//   const [selectedId, setSelectedId] = useState("1");
//   const [view, setView] = useState<"grid" | "list">("grid");
//   const [menuId, setMenuId] = useState<string | null>(null);
//   const [showCreateInfo, setShowCreateInfo] = useState(false);
//   const [notice, setNotice] = useState("");
//   const [deleteTarget, setDeleteTarget] = useState<MessageTemplate | null>(null);
//   const [sampleName, setSampleName] = useState("Customer");
//   const [sampleSecond, setSampleSecond] = useState(
//     "https://www.aaryaloans.com"
//   );

//   const filteredTemplates = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     return templates.filter((template) => {
//       const matchesSearch =
//         !query ||
//         template.name.toLowerCase().includes(query) ||
//         template.metaName.toLowerCase().includes(query) ||
//         template.body.toLowerCase().includes(query);

//       const matchesStatus =
//         statusFilter === "All statuses" || template.status === statusFilter;

//       const matchesCategory =
//         categoryFilter === "All categories" ||
//         template.category === categoryFilter;

//       const matchesLanguage =
//         languageFilter === "All languages" ||
//         template.language === languageFilter;

//       return (
//         matchesSearch && matchesStatus && matchesCategory && matchesLanguage
//       );
//     });
//   }, [templates, search, statusFilter, categoryFilter, languageFilter]);

//   const selectedTemplate =
//     filteredTemplates.find((template) => template.id === selectedId) ??
//     templates.find((template) => template.id === selectedId) ??
//     filteredTemplates[0] ??
//     templates[0];

//   const stats = useMemo(
//     () => ({
//       total: templates.length,
//       approved: templates.filter((t) => t.status === "Approved").length,
//       pending: templates.filter((t) => t.status === "Pending").length,
//       drafts: templates.filter((t) => t.status === "Draft").length,
//     }),
//     [templates]
//   );

//   function updateNotice(message: string) {
//     setNotice(message);
//     setMenuId(null);
//   }

//   function duplicateTemplate(template: MessageTemplate) {
//     const copy: MessageTemplate = {
//       ...template,
//       id: `${Date.now()}`,
//       name: `${template.name} (Copy)`,
//       metaName: `${template.metaName}_copy`,
//       status: "Draft",
//       updated: "Oct 29, 2026",
//     };

//     setTemplates((current) => [copy, ...current]);
//     setSelectedId(copy.id);
//     setStatusFilter("All statuses");
//     setCategoryFilter("All categories");
//     setSearch("");
//     updateNotice("A draft copy was created in this demo.");
//   }

//   function exportTemplates() {
//     const header = [
//       "Name",
//       "Meta template name",
//       "Category",
//       "Language",
//       "Status",
//       "Last updated",
//     ];

//     const rows = filteredTemplates.map((template) => [
//       template.name,
//       template.metaName,
//       template.category,
//       template.language,
//       template.status,
//       template.updated,
//     ]);

//     const csv = [header, ...rows]
//       .map((row) =>
//         row
//           .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
//           .join(",")
//       )
//       .join("\r\n");

//     const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const anchor = document.createElement("a");
//     anchor.href = url;
//     anchor.download = "aarya-message-templates.csv";
//     anchor.click();
//     URL.revokeObjectURL(url);
//     updateNotice("Template list exported.");
//   }

//   async function copyTemplateBody(template: MessageTemplate) {
//     try {
//       await navigator.clipboard.writeText(template.body);
//       updateNotice("Template body copied to clipboard.");
//     } catch {
//       updateNotice("Clipboard access was unavailable in this browser.");
//     }
//   }

//   function confirmDelete() {
//     if (!deleteTarget) return;

//     setTemplates((current) =>
//       current.filter((template) => template.id !== deleteTarget.id)
//     );

//     if (selectedId === deleteTarget.id) {
//       setSelectedId("");
//     }

//     setDeleteTarget(null);
//     updateNotice("Template removed from the local demo list.");
//   }

//   const previewBody = selectedTemplate
//     ? selectedTemplate.body
//         .replace(/\{\{1\}\}/g, sampleName.trim() || "Customer")
//         .replace(
//           /\{\{2\}\}/g,
//           sampleSecond.trim() || "your selected value"
//         )
//     : "";

//   return (
//     <div className="min-h-screen bg-[#f6f8fc] text-slate-900">
//       <div className="mx-auto max-w-[1600px] py-6 lg:py-8">
//         {/* Header */}
//         <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
//           <div>
//             <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
//               <Sparkles size={13} />
//               Messaging workspace
//             </div>
//             <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
//               Message templates
//             </h1>
//             <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
//               Manage WhatsApp message templates, review approval status, and
//               prepare consistent customer communications.
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
//             <button
//               onClick={exportTemplates}
//               className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
//             >
//               <ArrowDownUp size={16} />
//               Export list
//             </button>
//             <Link
//               href="/admin/templates/create"
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
//             >
//               <Plus size={18} />
//               Create template
//             </Link>
//           </div>
//         </div>

//         {/* Notice */}
//         {notice && (
//           <div className="mb-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
//             <CheckCircle2 size={17} className="shrink-0" />
//             <span>{notice}</span>
//             <button
//               onClick={() => setNotice("")}
//               className="ml-auto rounded-lg p-1 hover:bg-blue-100"
//               aria-label="Dismiss notification"
//             >
//               <X size={15} />
//             </button>
//           </div>
//         )}

//         {/* Hero banner */}
//         <div className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1735] via-[#102755] to-[#174a92] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8">
//           <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
//           <div className="pointer-events-none absolute -right-1 top-4 h-52 w-52 rounded-full border border-white/10" />
//           <div className="pointer-events-none absolute bottom-[-100px] right-[20%] h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

//           <div className="relative grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
//             <div className="max-w-2xl">
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
//                 <MessageCircle size={14} />
//                 WhatsApp Business Platform
//               </div>
//               <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
//                 Every conversation starts with the right message.
//               </h2>
//               <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80">
//                 Keep your approved templates organised, maintain consistent
//                 communication, and prepare compliant messages for your
//                 campaigns.
//               </p>
//               <div className="mt-6 flex flex-wrap gap-3">
//                 <button
//                   onClick={() => setShowCreateInfo(true)}
//                   className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-blue-50"
//                 >
//                   <Plus size={17} />
//                   New template
//                 </button>
//                 <button
//                   onClick={() =>
//                     setStatusFilter(
//                       statusFilter === "Pending" ? "All statuses" : "Pending"
//                     )
//                   }
//                   className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
//                 >
//                   View pending reviews
//                   <ArrowUpRight size={16} />
//                 </button>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-3 sm:min-w-[310px]">
//               <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
//                 <div className="flex items-center gap-2 text-blue-100/70">
//                   <FileText size={15} />
//                   <span className="text-xs">Template library</span>
//                 </div>
//                 <p className="mt-3 text-3xl font-bold">{stats.total}</p>
//                 <p className="mt-1 text-xs text-blue-100/70">Demo templates</p>
//               </div>
//               <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
//                 <div className="flex items-center gap-2 text-emerald-200">
//                   <BadgeCheck size={15} />
//                   <span className="text-xs">Approved</span>
//                 </div>
//                 <p className="mt-3 text-3xl font-bold">{stats.approved}</p>
//                 <p className="mt-1 text-xs text-blue-100/70">
//                   Sample statuses only
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           <StatCard
//             label="Total templates"
//             value={String(stats.total).padStart(2, "0")}
//             note="Templates in the local demo library"
//             icon={LayoutGrid}
//             tone="bg-blue-50 text-blue-600"
//           />
//           <StatCard
//             label="Approved"
//             value={String(stats.approved).padStart(2, "0")}
//             note="Demo status; verify against Meta"
//             icon={CheckCircle2}
//             tone="bg-emerald-50 text-emerald-600"
//           />
//           <StatCard
//             label="Pending review"
//             value={String(stats.pending).padStart(2, "0")}
//             note="Awaiting a real status sync"
//             icon={Clock3}
//             tone="bg-amber-50 text-amber-600"
//           />
//           <StatCard
//             label="Drafts"
//             value={String(stats.drafts).padStart(2, "0")}
//             note="Not ready for campaign use"
//             icon={Pencil}
//             tone="bg-violet-50 text-violet-600"
//           />
//         </div>

//         <div className="grid grid-cols-1 items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_390px]">
//           {/* Template library */}
//           <section className="min-w-0 rounded-3xl border border-slate-200/80 bg-white shadow-sm">
//             <div className="border-b border-slate-100 p-5 sm:p-6">
//               <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
//                 <div>
//                   <h2 className="text-lg font-bold text-slate-950">
//                     Template library
//                   </h2>
//                   <p className="mt-1 text-sm text-slate-500">
//                     Browse, filter, and preview your message templates.
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
//                   <button
//                     onClick={() => setView("grid")}
//                     aria-label="Grid view"
//                     className={`rounded-lg p-2.5 transition ${
//                       view === "grid"
//                         ? "bg-white text-blue-600 shadow-sm"
//                         : "text-slate-400 hover:text-slate-700"
//                     }`}
//                   >
//                     <LayoutGrid size={17} />
//                   </button>
//                   <button
//                     onClick={() => setView("list")}
//                     aria-label="List view"
//                     className={`rounded-lg p-2.5 transition ${
//                       view === "list"
//                         ? "bg-white text-blue-600 shadow-sm"
//                         : "text-slate-400 hover:text-slate-700"
//                     }`}
//                   >
//                     <List size={17} />
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_170px_180px_160px]">
//                 <div className="relative">
//                   <Search
//                     size={17}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                   <input
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder="Search templates..."
//                     className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
//                   />
//                 </div>

//                 <div className="relative">
//                   <Filter
//                     size={15}
//                     className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                   <select
//                     value={statusFilter}
//                     onChange={(e) => setStatusFilter(e.target.value)}
//                     className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
//                   >
//                     <option>All statuses</option>
//                     <option>Approved</option>
//                     <option>Pending</option>
//                     <option>Rejected</option>
//                     <option>Draft</option>
//                   </select>
//                   <ChevronDown
//                     size={15}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                 </div>

//                 <div className="relative">
//                   <Tag
//                     size={15}
//                     className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                   <select
//                     value={categoryFilter}
//                     onChange={(e) => setCategoryFilter(e.target.value)}
//                     className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
//                   >
//                     <option>All categories</option>
//                     <option>Marketing</option>
//                     <option>Utility</option>
//                     <option>Authentication</option>
//                   </select>
//                   <ChevronDown
//                     size={15}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                 </div>

//                 <div className="relative">
//                   <Globe2
//                     size={15}
//                     className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                   <select
//                     value={languageFilter}
//                     onChange={(e) => setLanguageFilter(e.target.value)}
//                     className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
//                   >
//                     <option>All languages</option>
//                     <option>English</option>
//                   </select>
//                   <ChevronDown
//                     size={15}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
//                 <p className="text-xs text-slate-500">
//                   Showing{" "}
//                   <span className="font-bold text-slate-800">
//                     {filteredTemplates.length}
//                   </span>{" "}
//                   of {templates.length} templates
//                 </p>
//                 <button
//                   onClick={() => {
//                     setSearch("");
//                     setStatusFilter("All statuses");
//                     setCategoryFilter("All categories");
//                     setLanguageFilter("All languages");
//                   }}
//                   className="text-xs font-semibold text-blue-600 hover:text-blue-800"
//                 >
//                   Clear filters
//                 </button>
//               </div>
//             </div>

//             {filteredTemplates.length === 0 ? (
//               <div className="px-6 py-16 text-center">
//                 <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//                   <Search size={23} />
//                 </div>
//                 <h3 className="mt-4 text-base font-bold text-slate-900">
//                   No templates found
//                 </h3>
//                 <p className="mt-2 text-sm text-slate-500">
//                   Try another search term or clear your filters.
//                 </p>
//               </div>
//             ) : view === "grid" ? (
//               <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5">
//                 {filteredTemplates.map((template) => {
//                   const active = selectedTemplate?.id === template.id;

//                   return (
//                     <article
//                       key={template.id}
//                       onClick={() => {
//                         setSelectedId(template.id);
//                         setMenuId(null);
//                       }}
//                       className={`group relative cursor-pointer rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
//                         active
//                           ? "border-blue-300 bg-blue-50/30 ring-2 ring-blue-500/10"
//                           : "border-slate-200 bg-white hover:border-slate-300"
//                       }`}
//                     >
//                       <div className="flex items-start justify-between gap-3">
//                         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-blue-50 group-hover:text-blue-600">
//                           <MessageSquareText size={21} />
//                         </div>

//                         <div className="relative">
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setMenuId(
//                                 menuId === template.id ? null : template.id
//                               );
//                             }}
//                             aria-label={`Actions for ${template.name}`}
//                             className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//                           >
//                             <MoreHorizontal size={19} />
//                           </button>

//                           {menuId === template.id && (
//                             <div
//                               onClick={(e) => e.stopPropagation()}
//                               className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
//                             >
//                               <button
//                                 onClick={() => {
//                                   setSelectedId(template.id);
//                                   setMenuId(null);
//                                 }}
//                                 className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-slate-600 hover:bg-slate-50"
//                               >
//                                 <Eye size={14} /> Preview template
//                               </button>
//                               <button
//                                 onClick={() => duplicateTemplate(template)}
//                                 className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-slate-600 hover:bg-slate-50"
//                               >
//                                 <Copy size={14} /> Duplicate as draft
//                               </button>
//                               <button
//                                 onClick={() => copyTemplateBody(template)}
//                                 className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-slate-600 hover:bg-slate-50"
//                               >
//                                 <FileText size={14} /> Copy message body
//                               </button>
//                               <div className="my-1 border-t border-slate-100" />
//                               <button
//                                 onClick={() => {
//                                   setDeleteTarget(template);
//                                   setMenuId(null);
//                                 }}
//                                 className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"
//                               >
//                                 <Trash2 size={14} /> Remove from demo
//                               </button>
//                             </div>
//                           )}
//                         </div>
//                       </div>

//                       <div className="mt-4 flex flex-wrap items-center gap-2">
//                         <CategoryBadge category={template.category} />
//                         <StatusBadge status={template.status} />
//                       </div>

//                       <h3 className="mt-4 text-base font-bold text-slate-900">
//                         {template.name}
//                       </h3>
//                       <p className="mt-1 break-all font-mono text-[11px] text-slate-400">
//                         {template.metaName}
//                       </p>
//                       <p className="mt-3 line-clamp-3 min-h-[60px] text-sm leading-5 text-slate-500">
//                         {template.body}
//                       </p>

//                       <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
//                         <div className="flex items-center gap-1.5 text-xs text-slate-500">
//                           <Globe2 size={13} />
//                           {template.language}
//                         </div>
//                         <span className="text-xs text-slate-400">
//                           {template.variables.length} variables
//                         </span>
//                       </div>

//                       <div className="mt-3 flex items-center justify-between gap-2">
//                         <span className="text-[11px] text-slate-400">
//                           Updated {template.updated}
//                         </span>
//                         <span
//                           className={`inline-flex items-center gap-1 text-xs font-semibold ${
//                             active ? "text-blue-600" : "text-slate-400"
//                           }`}
//                         >
//                           Preview <ArrowRight size={13} />
//                         </span>
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[760px] text-left">
//                   <thead>
//                     <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400">
//                       <th className="px-5 py-4">Template</th>
//                       <th className="px-4 py-4">Category</th>
//                       <th className="px-4 py-4">Language</th>
//                       <th className="px-4 py-4">Status</th>
//                       <th className="px-4 py-4">Updated</th>
//                       <th className="px-5 py-4 text-right">Action</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-slate-100">
//                     {filteredTemplates.map((template) => (
//                       <tr
//                         key={template.id}
//                         onClick={() => setSelectedId(template.id)}
//                         className={`cursor-pointer transition hover:bg-slate-50 ${
//                           selectedTemplate?.id === template.id
//                             ? "bg-blue-50/40"
//                             : "bg-white"
//                         }`}
//                       >
//                         <td className="px-5 py-4">
//                           <p className="text-sm font-bold text-slate-900">
//                             {template.name}
//                           </p>
//                           <p className="mt-1 font-mono text-[10px] text-slate-400">
//                             {template.metaName}
//                           </p>
//                         </td>
//                         <td className="px-4 py-4">
//                           <CategoryBadge category={template.category} />
//                         </td>
//                         <td className="px-4 py-4 text-sm text-slate-500">
//                           {template.language}
//                         </td>
//                         <td className="px-4 py-4">
//                           <StatusBadge status={template.status} />
//                         </td>
//                         <td className="px-4 py-4 text-xs text-slate-500">
//                           {template.updated}
//                         </td>
//                         <td className="px-5 py-4 text-right">
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSelectedId(template.id);
//                             }}
//                             className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-blue-200 hover:text-blue-600"
//                           >
//                             Preview
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//             <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
//               <span>Local demo data · Not synced with Meta</span>
//               <span>Template management workspace</span>
//             </div>
//           </section>

//           {/* Preview panel */}
//           <aside className="space-y-5 2xl:sticky 2xl:top-6">
//             <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
//               <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//                 <div>
//                   <h2 className="text-sm font-bold text-slate-900">
//                     Live preview
//                   </h2>
//                   <p className="mt-1 text-xs text-slate-500">
//                     Personalised message view
//                   </p>
//                 </div>
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
//                   <Smartphone size={18} />
//                 </div>
//               </div>

//               {selectedTemplate ? (
//                 <>
//                   <div className="bg-[#e9efe8] p-4">
//                     <div className="mb-3 flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
//                       <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
//                         <MessageCircle size={21} />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="truncate text-sm font-bold text-slate-900">
//                           Aarya Loans Solution
//                         </p>
//                         <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
//                           <BadgeCheck size={12} className="text-blue-600" />
//                           Business preview
//                         </div>
//                       </div>
//                     </div>

//                     <div className="ml-auto max-w-[95%] rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
//                       {selectedTemplate.header && (
//                         <p className="mb-3 text-sm font-bold text-slate-900">
//                           {selectedTemplate.header}
//                         </p>
//                       )}

//                       <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
//                         {previewBody}
//                       </p>

//                       {selectedTemplate.footer && (
//                         <p className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-400">
//                           {selectedTemplate.footer}
//                         </p>
//                       )}

//                       <p className="mt-3 text-right text-[10px] text-slate-400">
//                         Preview only
//                       </p>
//                     </div>

//                     <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">
//                       Illustrative design. Actual WhatsApp rendering depends
//                       on the submitted Meta template.
//                     </p>
//                   </div>

//                   <div className="space-y-4 p-5">
//                     <div>
//                       <p className="text-xs font-medium text-slate-400">
//                         Selected template
//                       </p>
//                       <p className="mt-1.5 text-sm font-bold text-slate-900">
//                         {selectedTemplate.name}
//                       </p>
//                       <p className="mt-1 break-all font-mono text-[11px] text-slate-400">
//                         {selectedTemplate.metaName}
//                       </p>
//                     </div>

//                     <div className="flex flex-wrap items-center gap-2">
//                       <CategoryBadge category={selectedTemplate.category} />
//                       <StatusBadge status={selectedTemplate.status} />
//                     </div>

//                     <div className="grid grid-cols-2 gap-3">
//                       <div className="rounded-xl bg-slate-50 p-3">
//                         <p className="text-[11px] text-slate-400">Language</p>
//                         <p className="mt-1 text-sm font-bold text-slate-800">
//                           {selectedTemplate.language}
//                         </p>
//                       </div>
//                       <div className="rounded-xl bg-slate-50 p-3">
//                         <p className="text-[11px] text-slate-400">Variables</p>
//                         <p className="mt-1 text-sm font-bold text-slate-800">
//                           {selectedTemplate.variables.length}
//                         </p>
//                       </div>
//                     </div>

//                     <div>
//                       <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
//                         Preview variables
//                       </p>
//                       <label className="text-xs font-semibold text-slate-600">
//                         Customer name
//                       </label>
//                       <input
//                         value={sampleName}
//                         onChange={(e) => setSampleName(e.target.value)}
//                         className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
//                       />
//                       <label className="mt-3 block text-xs font-semibold text-slate-600">
//                         Second variable / URL
//                       </label>
//                       <input
//                         value={sampleSecond}
//                         onChange={(e) => setSampleSecond(e.target.value)}
//                         className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
//                       />
//                     </div>

//                     <button
//                       onClick={() => copyTemplateBody(selectedTemplate)}
//                       className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//                     >
//                       <Copy size={16} />
//                       Copy message body
//                     </button>

//                     <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
//                       <div className="flex items-start gap-2">
//                         <ShieldCheck
//                           size={16}
//                           className="mt-0.5 shrink-0 text-amber-700"
//                         />
//                         <p className="text-xs leading-5 text-amber-900">
//                           Only templates confirmed as approved in your actual
//                           WhatsApp Business Account should be used for sending.
//                           These statuses are sample data.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </>
//               ) : (
//                 <div className="p-8 text-center">
//                   <FileText size={25} className="mx-auto text-slate-300" />
//                   <p className="mt-3 text-sm text-slate-500">
//                     Select a template to preview it.
//                   </p>
//                 </div>
//               )}
//             </section>

//             <section className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
//                 <ShieldCheck size={19} />
//               </div>
//               <h3 className="mt-4 text-sm font-bold text-slate-900">
//                 Built for responsible messaging
//               </h3>
//               <p className="mt-2 text-xs leading-5 text-slate-600">
//                 Keep marketing consent, opt-out suppression, approved
//                 templates, and accurate loan disclosures in your sending
//                 workflow.
//               </p>
//               <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-700">
//                 Compliance checklist <ArrowRight size={14} />
//               </div>
//             </section>
//           </aside>
//         </div>
//       </div>

//       {/* Create template guidance modal */}
//       {showCreateInfo && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
//           onClick={() => setShowCreateInfo(false)}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="create-template-title"
//             className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-start justify-between gap-4">
//               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
//                 <MessageSquareText size={23} />
//               </div>
//               <button
//                 onClick={() => setShowCreateInfo(false)}
//                 aria-label="Close"
//                 className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <h2
//               id="create-template-title"
//               className="mt-5 text-xl font-bold text-slate-950"
//             >
//               Create a WhatsApp template
//             </h2>
//             <p className="mt-2 text-sm leading-6 text-slate-500">
//               The next step is to build a template editor that submits
//               template name, category, language, message body, variables, and
//               optional buttons to your backend.
//             </p>

//             <div className="mt-5 space-y-3">
//               {[
//                 "Create the template and validate variable placeholders.",
//                 "Submit it through the connected WhatsApp Business Account.",
//                 "Sync Meta's real approval status before campaign use.",
//               ].map((item, index) => (
//                 <div key={item} className="flex items-start gap-3">
//                   <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
//                     {index + 1}
//                   </div>
//                   <p className="pt-1 text-sm leading-5 text-slate-600">{item}</p>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
//               The template creation API has not been connected yet. The current
//               library is local demo data and cannot submit templates to Meta.
//             </div>

//             <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
//               <button
//                 onClick={() => setShowCreateInfo(false)}
//                 className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//               >
//                 Close
//               </button>
//               <Link
//                 href="/admin/campaigns/create"
//                 className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
//               >
//                 Create campaign instead
//                 <ArrowRight size={16} />
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Delete confirmation */}
//       {deleteTarget && (
//         <div
//           className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
//           onClick={() => setDeleteTarget(null)}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="delete-template-title"
//             className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
//               <Trash2 size={22} />
//             </div>
//             <h2
//               id="delete-template-title"
//               className="mt-4 text-lg font-bold text-slate-900"
//             >
//               Remove this template?
//             </h2>
//             <p className="mt-2 text-sm leading-6 text-slate-500">
//               This removes <strong>{deleteTarget.name}</strong> from the local
//               demo list only. It does not delete a template from Meta.
//             </p>
//             <div className="mt-6 flex gap-3">
//               <button
//                 onClick={() => setDeleteTarget(null)}
//                 className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={confirmDelete}
//                 className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white hover:bg-rose-700"
//               >
//                 Remove
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDownUp,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copy,
  ExternalLink,
  FileText,
  Filter,
  Globe2,
  LayoutGrid,
  List,
  LoaderCircle,
  MessageCircle,
  MessageSquareText,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  X,
} from "lucide-react";

import { api } from "@/lib/api-client";
import {
  formatDateTime,
  getBodyVariables,
  templateUnsupportedReason,
} from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types and label maps                                                */
/* ------------------------------------------------------------------ */

type TemplateStatus =
  | "APPROVED"
  | "PENDING"
  | "REJECTED"
  | "PAUSED"
  | "DISABLED"
  | "UNKNOWN";

type TemplateCategory = "MARKETING" | "UTILITY" | "AUTHENTICATION" | "UNKNOWN";

type ApiTemplate = {
  id: number;
  metaTemplateId: string | null;
  name: string;
  language: string;
  category: TemplateCategory;
  status: TemplateStatus;
  headerType: string | null;
  headerText: string | null;
  bodyText: string;
  footerText: string | null;
  components: unknown;
  lastSyncedAt: string | null;
  updatedAt: string;
};

type ListResponse = {
  data: ApiTemplate[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type Notice = { type: "info" | "error"; text: string } | null;

const STATUS_LABELS: Record<TemplateStatus, string> = {
  APPROVED: "Approved",
  PENDING: "Pending",
  REJECTED: "Rejected",
  PAUSED: "Paused",
  DISABLED: "Disabled",
  UNKNOWN: "Unknown",
};

const CATEGORY_LABELS: Record<TemplateCategory, string> = {
  MARKETING: "Marketing",
  UTILITY: "Utility",
  AUTHENTICATION: "Authentication",
  UNKNOWN: "Unknown",
};

const STATUS_STYLES: Record<TemplateStatus, string> = {
  APPROVED: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  PENDING: "bg-amber-50 text-amber-700 ring-amber-600/15",
  REJECTED: "bg-rose-50 text-rose-700 ring-rose-600/15",
  PAUSED: "bg-orange-50 text-orange-700 ring-orange-600/15",
  DISABLED: "bg-slate-100 text-slate-600 ring-slate-500/10",
  UNKNOWN: "bg-slate-100 text-slate-600 ring-slate-500/10",
};

const CATEGORY_STYLES: Record<TemplateCategory, string> = {
  MARKETING: "bg-violet-50 text-violet-700",
  UTILITY: "bg-blue-50 text-blue-700",
  AUTHENTICATION: "bg-orange-50 text-orange-700",
  UNKNOWN: "bg-slate-100 text-slate-600",
};

const LANGUAGE_NAMES: Record<string, string> = {
  en: "English",
  en_US: "English (US)",
  en_GB: "English (UK)",
  hi: "Hindi",
  mr: "Marathi",
  gu: "Gujarati",
  ta: "Tamil",
  te: "Telugu",
  kn: "Kannada",
  bn: "Bengali",
};

const languageLabel = (code: string) => LANGUAGE_NAMES[code] ?? code;

function prettyName(name: string) {
  return name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function templateButtons(template: ApiTemplate | null): string[] {
  if (!template || !Array.isArray(template.components)) return [];

  const group = (template.components as any[]).find(
    (c) => c?.type === "BUTTONS",
  );

  return Array.isArray(group?.buttons)
    ? group.buttons.map((b: any) => String(b?.text ?? "")).filter(Boolean)
    : [];
}

function StatusBadge({ status }: { status: TemplateStatus }) {
  const Icon =
    status === "APPROVED"
      ? CheckCircle2
      : status === "PENDING"
        ? Clock3
        : status === "UNKNOWN"
          ? FileText
          : AlertCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_STYLES[status]}`}
    >
      <Icon size={13} />
      {STATUS_LABELS[status]}
    </span>
  );
}

function CategoryBadge({ category }: { category: TemplateCategory }) {
  return (
    <span
      className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold ${CATEGORY_STYLES[category]}`}
    >
      {CATEGORY_LABELS[category]}
    </span>
  );
}

function ReadyChip({ template }: { template: ApiTemplate }) {
  const reason = templateUnsupportedReason(template);
  const ready = template.status === "APPROVED" && !reason;

  if (ready) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
        <CheckCircle2 size={11} /> Ready for campaigns
      </span>
    );
  }

  return (
    <span
      title={
        template.status !== "APPROVED"
          ? "Only approved templates can be used"
          : (reason ?? undefined)
      }
      className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700"
    >
      <AlertCircle size={11} />
      {template.status !== "APPROVED" ? "Not approved" : "Not usable yet"}
    </span>
  );
}

function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  note: string;
  icon: typeof FileText;
  tone: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            {value}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}
        >
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">{note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function MessageTemplatesPage() {
  const [templates, setTemplates] = useState<ApiTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [languageFilter, setLanguageFilter] = useState("All languages");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Sample values for the preview, keyed by "<templateId>-<variable>".
  const [sampleValues, setSampleValues] = useState<Record<string, string>>({});

  /* ---------------------------- data loading ---------------------------- */

  async function loadTemplates() {
    setLoading(true);

    try {
      const all: ApiTemplate[] = [];
      let page = 1;
      let pages = 1;

      do {
        const res = await api<ListResponse>(
          `/api/admins/whatsapp/templates?limit=100&page=${page}`,
        );
        all.push(...res.data);
        pages = res.pagination.totalPages;
        page += 1;
      } while (page <= pages && page <= 20);

      setTemplates(all);
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error ? error.message : "Could not load templates.",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTemplates();
  }, []);

  async function syncFromMeta() {
    setSyncing(true);
    setNotice(null);

    try {
      const res = await api<{ synced: number; failed: number }>(
        "/api/admins/whatsapp/templates/sync",
        { method: "POST" },
      );

      await loadTemplates();

      setNotice({
        type: "info",
        text:
          `Synced ${res.synced} template${res.synced !== 1 ? "s" : ""} from Meta.` +
          (res.failed > 0 ? ` ${res.failed} could not be saved.` : ""),
      });
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Could not sync templates from Meta.",
      });
    } finally {
      setSyncing(false);
    }
  }

  /* ------------------------------ filtering ----------------------------- */

  const languages = useMemo(
    () => Array.from(new Set(templates.map((t) => t.language))).sort(),
    [templates],
  );

  const filteredTemplates = useMemo(() => {
    const query = search.trim().toLowerCase();

    return templates.filter((template) => {
      const matchesSearch =
        !query ||
        template.name.toLowerCase().includes(query) ||
        template.bodyText.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All statuses" ||
        STATUS_LABELS[template.status] === statusFilter;

      const matchesCategory =
        categoryFilter === "All categories" ||
        CATEGORY_LABELS[template.category] === categoryFilter;

      const matchesLanguage =
        languageFilter === "All languages" ||
        template.language === languageFilter;

      return (
        matchesSearch && matchesStatus && matchesCategory && matchesLanguage
      );
    });
  }, [templates, search, statusFilter, categoryFilter, languageFilter]);

  const selectedTemplate =
    templates.find((template) => template.id === selectedId) ??
    filteredTemplates[0] ??
    null;

  const stats = useMemo(() => {
    const approved = templates.filter((t) => t.status === "APPROVED").length;
    const pending = templates.filter((t) => t.status === "PENDING").length;

    return {
      total: templates.length,
      approved,
      pending,
      other: templates.length - approved - pending,
    };
  }, [templates]);

  const lastSynced = useMemo(() => {
    const times = templates
      .map((t) => (t.lastSyncedAt ? new Date(t.lastSyncedAt).getTime() : 0))
      .filter(Boolean);

    return times.length ? new Date(Math.max(...times)).toISOString() : null;
  }, [templates]);

  function clearFilters() {
    setSearch("");
    setStatusFilter("All statuses");
    setCategoryFilter("All categories");
    setLanguageFilter("All languages");
  }

  /* ------------------------------ preview ------------------------------- */

  const variableKeys = selectedTemplate
    ? getBodyVariables(selectedTemplate.bodyText)
    : [];

  function fill(text: string) {
    if (!selectedTemplate) return text;

    return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
      const value = sampleValues[`${selectedTemplate.id}-${key}`]?.trim();
      if (value) return value;
      return key === "1" ? "Customer" : match;
    });
  }

  const previewBody = selectedTemplate ? fill(selectedTemplate.bodyText) : "";
  const previewHeader =
    selectedTemplate?.headerType === "TEXT" && selectedTemplate.headerText
      ? fill(selectedTemplate.headerText)
      : "";
  const buttons = templateButtons(selectedTemplate);
  const selectedReason = selectedTemplate
    ? templateUnsupportedReason(selectedTemplate)
    : null;

  /* ------------------------------- actions ------------------------------ */

  async function copyTemplateBody(template: ApiTemplate) {
    try {
      await navigator.clipboard.writeText(template.bodyText);
      setNotice({ type: "info", text: "Template body copied to clipboard." });
    } catch {
      setNotice({
        type: "error",
        text: "Clipboard access was unavailable in this browser.",
      });
    }
  }

  function exportTemplates() {
    const header = [
      "Name",
      "Category",
      "Language",
      "Status",
      "Meta template ID",
      "Last synced",
    ];

    const rows = filteredTemplates.map((template) => [
      template.name,
      CATEGORY_LABELS[template.category],
      template.language,
      STATUS_LABELS[template.status],
      template.metaTemplateId ?? "",
      template.lastSyncedAt ? formatDateTime(template.lastSyncedAt) : "",
    ]);

    const csv = [header, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
      )
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "aarya-message-templates.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  /* -------------------------------- render ------------------------------ */

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-slate-900">
      <div className="mx-auto max-w-[1600px] py-6 lg:py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <Sparkles size={13} />
              Messaging workspace
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Message templates
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              WhatsApp templates fetched from your Meta Business Account. Sync
              to pull the latest templates and approval status.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {lastSynced
                ? `Last synced ${formatDateTime(lastSynced)}`
                : "Not synced yet"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={exportTemplates}
              disabled={filteredTemplates.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
            >
              <ArrowDownUp size={16} />
              Export list
            </button>
            <a
              href="https://business.facebook.com/wa/manage/message-templates/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <ExternalLink size={16} />
              Manage in Meta
            </a>
            <button
              type="button"
              onClick={syncFromMeta}
              disabled={syncing}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60"
            >
              <RefreshCw size={17} className={syncing ? "animate-spin" : ""} />
              {syncing ? "Syncing..." : "Sync from Meta"}
            </button>
          </div>
        </div>

        {/* Notice */}
        {notice && (
          <div
            className={`mb-5 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
              notice.type === "error"
                ? "border-red-100 bg-red-50 text-red-800"
                : "border-blue-100 bg-blue-50 text-blue-800"
            }`}
          >
            {notice.type === "error" ? (
              <AlertCircle size={17} className="shrink-0" />
            ) : (
              <CheckCircle2 size={17} className="shrink-0" />
            )}
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="ml-auto rounded-lg p-1 opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {/* Hero banner */}
        <div className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1735] via-[#102755] to-[#174a92] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-1 top-4 h-52 w-52 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-100px] right-[20%] h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
                <MessageCircle size={14} />
                WhatsApp Business Platform
              </div>
              <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                Every conversation starts with the right message.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80">
                Templates are created and approved in Meta. Sync them here, then
                use any approved template in a campaign.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={syncFromMeta}
                  disabled={syncing}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-blue-50 disabled:opacity-60"
                >
                  <RefreshCw
                    size={16}
                    className={syncing ? "animate-spin" : ""}
                  />
                  Sync from Meta
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setStatusFilter(
                      statusFilter === "Pending" ? "All statuses" : "Pending",
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  {statusFilter === "Pending"
                    ? "Show all"
                    : "View pending reviews"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-[310px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
                <div className="flex items-center gap-2 text-blue-100/70">
                  <FileText size={15} />
                  <span className="text-xs">Template library</span>
                </div>
                <p className="mt-3 text-3xl font-bold">{stats.total}</p>
                <p className="mt-1 text-xs text-blue-100/70">
                  Synced from Meta
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
                <div className="flex items-center gap-2 text-emerald-200">
                  <BadgeCheck size={15} />
                  <span className="text-xs">Approved</span>
                </div>
                <p className="mt-3 text-3xl font-bold">{stats.approved}</p>
                <p className="mt-1 text-xs text-blue-100/70">
                  Usable for sending
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total templates"
            value={String(stats.total).padStart(2, "0")}
            note="Templates synced from your WhatsApp account"
            icon={LayoutGrid}
            tone="bg-blue-50 text-blue-600"
          />
          <StatCard
            label="Approved"
            value={String(stats.approved).padStart(2, "0")}
            note="Approved by Meta"
            icon={CheckCircle2}
            tone="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            label="Pending review"
            value={String(stats.pending).padStart(2, "0")}
            note="Waiting for Meta's decision"
            icon={Clock3}
            tone="bg-amber-50 text-amber-600"
          />
          <StatCard
            label="Rejected / paused"
            value={String(stats.other).padStart(2, "0")}
            note="Rejected, paused, disabled or unknown"
            icon={AlertCircle}
            tone="bg-rose-50 text-rose-600"
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_390px]">
          {/* Template library */}
          <section className="min-w-0 rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">
                    Template library
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Browse, filter, and preview your message templates.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                    className={`rounded-lg p-2.5 transition ${
                      view === "grid"
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    <LayoutGrid size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("list")}
                    aria-label="List view"
                    className={`rounded-lg p-2.5 transition ${
                      view === "list"
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    <List size={17} />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_170px_180px_160px]">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search templates..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
                  >
                    <option>All statuses</option>
                    {Object.values(STATUS_LABELS).map((label) => (
                      <option key={label}>{label}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>

                <div className="relative">
                  <Tag
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
                  >
                    <option>All categories</option>
                    <option>Marketing</option>
                    <option>Utility</option>
                    <option>Authentication</option>
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>

                <div className="relative">
                  <Globe2
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={languageFilter}
                    onChange={(e) => setLanguageFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
                  >
                    <option value="All languages">All languages</option>
                    {languages.map((code) => (
                      <option key={code} value={code}>
                        {languageLabel(code)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Showing{" "}
                  <span className="font-bold text-slate-800">
                    {filteredTemplates.length}
                  </span>{" "}
                  of {templates.length} templates
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                >
                  Clear filters
                </button>
              </div>
            </div>

            {loading && templates.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <LoaderCircle
                  size={24}
                  className="mx-auto animate-spin text-blue-500"
                />
                <p className="mt-3 text-sm text-slate-400">
                  Loading templates...
                </p>
              </div>
            ) : templates.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <MessageSquareText size={23} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  No templates yet
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  Create templates in WhatsApp Manager, wait for Meta&apos;s
                  approval, then sync them here.
                </p>
                <button
                  type="button"
                  onClick={syncFromMeta}
                  disabled={syncing}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  <RefreshCw
                    size={16}
                    className={syncing ? "animate-spin" : ""}
                  />
                  Sync from Meta
                </button>
              </div>
            ) : filteredTemplates.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Search size={23} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  No templates found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try another search term or clear your filters.
                </p>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5">
                {filteredTemplates.map((template) => {
                  const active = selectedTemplate?.id === template.id;

                  return (
                    <article
                      key={template.id}
                      onClick={() => setSelectedId(template.id)}
                      className={`group relative cursor-pointer rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                        active
                          ? "border-blue-300 bg-blue-50/30 ring-2 ring-blue-500/10"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-blue-50 group-hover:text-blue-600">
                          <MessageSquareText size={21} />
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyTemplateBody(template);
                          }}
                          aria-label={`Copy body of ${template.name}`}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                          <Copy size={17} />
                        </button>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <CategoryBadge category={template.category} />
                        <StatusBadge status={template.status} />
                      </div>

                      <h3 className="mt-4 text-base font-bold text-slate-900">
                        {prettyName(template.name)}
                      </h3>
                      <p className="mt-1 break-all font-mono text-[11px] text-slate-400">
                        {template.name}
                      </p>
                      <p className="mt-3 line-clamp-3 min-h-[60px] text-sm leading-5 text-slate-500">
                        {template.bodyText}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Globe2 size={13} />
                          {languageLabel(template.language)}
                        </div>
                        <span className="text-xs text-slate-400">
                          {getBodyVariables(template.bodyText).length} variables
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <ReadyChip template={template} />
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            active ? "text-blue-600" : "text-slate-400"
                          }`}
                        >
                          Preview <ArrowRight size={13} />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-left">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="px-5 py-4">Template</th>
                      <th className="px-4 py-4">Category</th>
                      <th className="px-4 py-4">Language</th>
                      <th className="px-4 py-4">Status</th>
                      <th className="px-4 py-4">Campaigns</th>
                      <th className="px-4 py-4">Last synced</th>
                      <th className="px-5 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTemplates.map((template) => (
                      <tr
                        key={template.id}
                        onClick={() => setSelectedId(template.id)}
                        className={`cursor-pointer transition hover:bg-slate-50 ${
                          selectedTemplate?.id === template.id
                            ? "bg-blue-50/40"
                            : "bg-white"
                        }`}
                      >
                        <td className="px-5 py-4">
                          <p className="text-sm font-bold text-slate-900">
                            {prettyName(template.name)}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-slate-400">
                            {template.name}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <CategoryBadge category={template.category} />
                        </td>
                        <td className="px-4 py-4 text-sm text-slate-500">
                          {languageLabel(template.language)}
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={template.status} />
                        </td>
                        <td className="px-4 py-4">
                          <ReadyChip template={template} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                          {template.lastSyncedAt
                            ? formatDay(template.lastSyncedAt)
                            : "—"}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedId(template.id);
                            }}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-blue-200 hover:text-blue-600"
                          >
                            Preview
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
              <span>
                {lastSynced
                  ? `Synced from Meta · ${formatDateTime(lastSynced)}`
                  : "Not synced with Meta yet"}
              </span>
              <span>Template management workspace</span>
            </div>
          </section>

          {/* Preview panel */}
          <aside className="space-y-5 2xl:sticky 2xl:top-6">
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Live preview
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Personalised message view
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Smartphone size={18} />
                </div>
              </div>

              {selectedTemplate ? (
                <>
                  <div className="bg-[#e9efe8] p-4">
                    <div className="mb-3 flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <MessageCircle size={21} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900">
                          Aarya Loans Solution
                        </p>
                        <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                          <BadgeCheck size={12} className="text-blue-600" />
                          Business preview
                        </div>
                      </div>
                    </div>

                    <div className="ml-auto max-w-[95%] rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                      {selectedTemplate.headerType &&
                        selectedTemplate.headerType !== "TEXT" && (
                          <div className="mb-3 flex h-24 items-center justify-center rounded-xl bg-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-400">
                            {selectedTemplate.headerType.toLowerCase()} header
                          </div>
                        )}

                      {previewHeader && (
                        <p className="mb-3 text-sm font-bold text-slate-900">
                          {previewHeader}
                        </p>
                      )}

                      <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                        {previewBody}
                      </p>

                      {selectedTemplate.footerText && (
                        <p className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-400">
                          {selectedTemplate.footerText}
                        </p>
                      )}

                      <p className="mt-3 text-right text-[10px] text-slate-400">
                        Preview only
                      </p>
                    </div>

                    {buttons.length > 0 && (
                      <div className="ml-auto mt-2 max-w-[95%] space-y-2">
                        {buttons.map((label) => (
                          <div
                            key={label}
                            className="rounded-xl bg-white py-2.5 text-center text-sm font-semibold text-blue-600 shadow-sm"
                          >
                            {label}
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">
                      Illustrative design. Actual WhatsApp rendering is decided
                      by the approved Meta template.
                    </p>
                  </div>

                  <div className="space-y-4 p-5">
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Selected template
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-slate-900">
                        {prettyName(selectedTemplate.name)}
                      </p>
                      <p className="mt-1 break-all font-mono text-[11px] text-slate-400">
                        {selectedTemplate.name}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <CategoryBadge category={selectedTemplate.category} />
                      <StatusBadge status={selectedTemplate.status} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-[11px] text-slate-400">Language</p>
                        <p className="mt-1 text-sm font-bold text-slate-800">
                          {languageLabel(selectedTemplate.language)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-[11px] text-slate-400">Variables</p>
                        <p className="mt-1 text-sm font-bold text-slate-800">
                          {variableKeys.length}
                        </p>
                      </div>
                    </div>

                    {selectedTemplate.metaTemplateId && (
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-[11px] text-slate-400">
                          Meta template ID
                        </p>
                        <p className="mt-1 break-all font-mono text-[11px] text-slate-700">
                          {selectedTemplate.metaTemplateId}
                        </p>
                      </div>
                    )}

                    {variableKeys.length > 0 && (
                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Preview variables
                        </p>
                        <div className="space-y-3">
                          {variableKeys.map((key) => (
                            <div key={key}>
                              <label className="text-xs font-semibold text-slate-600">
                                Variable {`{{${key}}}`}
                              </label>
                              <input
                                value={
                                  sampleValues[
                                    `${selectedTemplate.id}-${key}`
                                  ] ?? ""
                                }
                                onChange={(e) =>
                                  setSampleValues((current) => ({
                                    ...current,
                                    [`${selectedTemplate.id}-${key}`]:
                                      e.target.value,
                                  }))
                                }
                                placeholder={
                                  key === "1"
                                    ? "Customer"
                                    : `Sample for {{${key}}}`
                                }
                                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => copyTemplateBody(selectedTemplate)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Copy size={16} />
                      Copy message body
                    </button>

                    {selectedTemplate.status === "APPROVED" &&
                    !selectedReason ? (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                        <div className="flex items-start gap-2">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-emerald-700"
                          />
                          <p className="text-xs leading-5 text-emerald-900">
                            Approved by Meta and ready to use in a campaign.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                        <div className="flex items-start gap-2">
                          <ShieldCheck
                            size={16}
                            className="mt-0.5 shrink-0 text-amber-700"
                          />
                          <p className="text-xs leading-5 text-amber-900">
                            {selectedTemplate.status !== "APPROVED"
                              ? "This template is not approved by Meta, so it cannot be used for sending."
                              : `${selectedReason}.`}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="p-8 text-center">
                  <FileText size={25} className="mx-auto text-slate-300" />
                  <p className="mt-3 text-sm text-slate-500">
                    Select a template to preview it.
                  </p>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <ShieldCheck size={19} />
              </div>
              <h3 className="mt-4 text-sm font-bold text-slate-900">
                How templates work
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Create or edit templates in WhatsApp Manager. Once Meta approves
                a template, press &ldquo;Sync from Meta&rdquo; and it becomes
                available when you create a campaign. Keep marketing consent and
                accurate loan disclosures in every message.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
