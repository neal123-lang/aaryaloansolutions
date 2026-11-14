// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useMemo, useState } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   CalendarClock,
//   Check,
//   CheckCircle2,
//   ChevronDown,
//   Clock3,
//   FileText,
//   Info,
//   MessageCircle,
//   MessageSquareText,
//   Phone,
//   Send,
//   ShieldCheck,
//   Sparkles,
//   Users,
//   WalletCards,
//   X,
//   Eye,
//   AlertCircle,
//   Save,
// } from "lucide-react";

// type CampaignTemplate = {
//   id: string;
//   name: string;
//   category: string;
//   language: string;
//   body: string;
//   variables: string[];
// };

// const templates: CampaignTemplate[] = [
//   {
//     id: "personal_loan_offer",
//     name: "Personal Loan Introduction",
//     category: "Marketing",
//     language: "English",
//     body:
//       "Hello {{1}}, explore personal loan options with Aarya Loans Solution. Eligibility and terms depend on your profile. Reply to learn more or visit {{2}}. Reply STOP to opt out.",
//     variables: ["Customer name", "Website URL"],
//   },
//   {
//     id: "business_finance",
//     name: "Business Finance Enquiry",
//     category: "Marketing",
//     language: "English",
//     body:
//       "Hello {{1}}, looking for business finance? Aarya Loans Solution can help you explore available financing options based on your requirements. Learn more: {{2}}. Reply STOP to opt out.",
//     variables: ["Customer name", "Website URL"],
//   },
//   {
//     id: "home_loan_enquiry",
//     name: "Home Loan Information",
//     category: "Marketing",
//     language: "English",
//     body:
//       "Hello {{1}}, planning to purchase a home? Explore home loan options with Aarya Loans Solution. Eligibility, interest rates and approval are subject to lender policies. Learn more: {{2}}. Reply STOP to opt out.",
//     variables: ["Customer name", "Website URL"],
//   },
// ];

// const audienceOptions = [
//   {
//     id: "personal-loan",
//     name: "Personal Loan Prospects",
//     description: "Contacts assigned to the personal loan segment",
//     count: 0,
//   },
//   {
//     id: "business-loan",
//     name: "Business Loan Prospects",
//     description: "Contacts interested in business financing",
//     count: 0,
//   },
//   {
//     id: "home-loan",
//     name: "Home Loan Prospects",
//     description: "Contacts interested in home financing",
//     count: 0,
//   },
//   {
//     id: "all-consented",
//     name: "All Eligible Contacts",
//     description: "Only contacts with valid WhatsApp marketing consent",
//     count: 0,
//   },
// ];

// const inputClass =
//   "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

// const labelClass = "text-sm font-semibold text-slate-700";

// function SectionHeading({
//   number,
//   title,
//   description,
// }: {
//   number: string;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="mb-5 flex items-start gap-3">
//       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
//         {number}
//       </div>
//       <div>
//         <h2 className="text-base font-bold text-slate-900">{title}</h2>
//         <p className="mt-1 text-sm leading-6 text-slate-500">
//           {description}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default function CreateCampaignPage() {
//   const router = useRouter();

//   const [campaignName, setCampaignName] = useState("");
//   const [objective, setObjective] = useState("lead-generation");
//   const [audience, setAudience] = useState("personal-loan");
//   const [templateId, setTemplateId] = useState(templates[0].id);
//   const [scheduleType, setScheduleType] = useState("now");
//   const [scheduledAt, setScheduledAt] = useState("");
//   const [customerName, setCustomerName] = useState("Customer");
//   const [websiteUrl, setWebsiteUrl] = useState("https://www.aaryaloans.com");
//   const [notes, setNotes] = useState("");
//   const [consentConfirmed, setConsentConfirmed] = useState(false);
//   const [templateConfirmed, setTemplateConfirmed] = useState(false);
//   const [reviewOpen, setReviewOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);

//   const selectedTemplate = useMemo(
//     () => templates.find((template) => template.id === templateId) ?? templates[0],
//     [templateId]
//   );

//   const selectedAudience = useMemo(
//     () => audienceOptions.find((option) => option.id === audience) ?? audienceOptions[0],
//     [audience]
//   );

//   const previewMessage = selectedTemplate.body
//     .replace("{{1}}", customerName.trim() || "Customer")
//     .replace("{{2}}", websiteUrl.trim() || "https://www.aaryaloans.com");

//   const canReview =
//     campaignName.trim().length >= 3 &&
//     Boolean(templateId) &&
//     Boolean(audience) &&
//     consentConfirmed &&
//     templateConfirmed &&
//     (scheduleType === "now" ||
//       (scheduleType === "scheduled" &&
//         Boolean(scheduledAt) &&
//         new Date(scheduledAt).getTime() > Date.now()));

//   function handleReview() {
//     setError("");

//     if (campaignName.trim().length < 3) {
//       setError("Enter a campaign name with at least 3 characters.");
//       return;
//     }

//     if (!consentConfirmed || !templateConfirmed) {
//       setError("Please confirm contact consent and approved template requirements.");
//       return;
//     }

//     if (scheduleType === "scheduled") {
//       if (!scheduledAt || new Date(scheduledAt).getTime() <= Date.now()) {
//         setError("Choose a future date and time for your campaign.");
//         return;
//       }
//     }

//     setReviewOpen(true);
//   }

//   async function handleSaveDraft() {
//     setError("");
//     setSaving(true);

//     try {
//       // Connect this action to your backend to persist the draft.
//       // This demo does not save to a database.
//       const draft = {
//         name: campaignName.trim(),
//         objective,
//         audience,
//         templateId,
//         scheduleType,
//         scheduledAt: scheduleType === "scheduled" ? scheduledAt : null,
//         variables: {
//           customerName: customerName.trim(),
//           websiteUrl: websiteUrl.trim(),
//         },
//         notes: notes.trim(),
//         status: "Draft",
//       };

//       console.info("Campaign draft preview:", draft);
//       setSuccess(true);
//     } catch {
//       setError("Unable to save the campaign draft. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   }

//   async function handleConfirmCampaign() {
//     setError("");
//     setSaving(true);

//     try {
//       // TODO: POST the reviewed campaign to your authenticated backend.
//       // The backend must verify consent, template approval, and audience eligibility.
//       // Do not call the WhatsApp send API directly from the browser.
//       const campaignPayload = {
//         name: campaignName.trim(),
//         objective,
//         audience,
//         templateId,
//         scheduleType,
//         scheduledAt: scheduleType === "scheduled" ? scheduledAt : null,
//         variables: {
//           customerName: customerName.trim(),
//           websiteUrl: websiteUrl.trim(),
//         },
//         notes: notes.trim(),
//         status: scheduleType === "scheduled" ? "Scheduled" : "Pending review",
//       };

//       console.info("Campaign submission preview:", campaignPayload);
//       setReviewOpen(false);
//       setSuccess(true);
//     } catch {
//       setError("Unable to prepare this campaign. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   }

//   if (success) {
//     return (
//       <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
//         <div className="mx-auto flex min-h-[75vh] max-w-xl items-center">
//           <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
//               <CheckCircle2 size={32} />
//             </div>
//             <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
//               Campaign details prepared
//             </h1>
//             <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
//               Your campaign configuration is ready in this demo. It has not
//               been saved to your database, scheduled on Meta, or sent to any
//               WhatsApp contacts.
//             </p>

//             <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-left">
//               <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//                 Campaign
//               </p>
//               <p className="mt-1 font-semibold text-slate-900">{campaignName}</p>
//               <p className="mt-3 text-sm text-slate-600">
//                 {selectedTemplate.name}
//               </p>
//               <p className="mt-1 text-sm text-slate-500">
//                 {scheduleType === "scheduled" && scheduledAt
//                   ? `Planned for ${new Date(scheduledAt).toLocaleString()}`
//                   : "Manual launch after backend integration"}
//               </p>
//             </div>

//             <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//               <button
//                 onClick={() => router.push("/admin/campaigns")}
//                 className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
//               >
//                 View campaigns <ArrowRight size={16} />
//               </button>
//               <button
//                 onClick={() => {
//                   setSuccess(false);
//                   setReviewOpen(false);
//                 }}
//                 className="flex flex-1 items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//               >
//                 Continue editing
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50/80 text-slate-900">
//       <div className="mx-auto max-w-[1600px] py-6 lg:py-8">
//         {/* Page header */}
//         <div className="mb-7">
//           <Link
//             href="/admin/campaigns"
//             className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
//           >
//             <ArrowLeft size={16} />
//             Back to campaigns
//           </Link>

//           <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
//             <div>
//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
//                 <Sparkles size={14} />
//                 CAMPAIGN STUDIO
//               </div>
//               <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
//                 Create campaign
//               </h1>
//               <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
//                 Build a compliant WhatsApp campaign, choose your audience, and
//                 review the message before launch.
//               </p>
//             </div>

//             <div className="flex flex-wrap items-center gap-3">
//               <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 shadow-sm">
//                 <span className="h-2 w-2 rounded-full bg-amber-400" />
//                 Draft mode
//               </div>
//               <button
//                 onClick={handleSaveDraft}
//                 disabled={saving}
//                 className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
//               >
//                 <Save size={16} />
//                 Save draft
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Progress */}
//         <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
//           {[
//             { number: "01", title: "Campaign details", description: "Name and audience" },
//             { number: "02", title: "Message content", description: "Template and preview" },
//             { number: "03", title: "Schedule & review", description: "Timing and compliance" },
//           ].map((step, index) => (
//             <div
//               key={step.number}
//               className={`flex items-center gap-3 rounded-2xl border p-4 ${
//                 index === 0
//                   ? "border-blue-200 bg-blue-50/70"
//                   : "border-slate-200 bg-white"
//               }`}
//             >
//               <div
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
//                   index === 0
//                     ? "bg-blue-600 text-white"
//                     : "bg-slate-100 text-slate-500"
//                 }`}
//               >
//                 {step.number}
//               </div>
//               <div>
//                 <p className="text-sm font-bold text-slate-900">{step.title}</p>
//                 <p className="mt-0.5 text-xs text-slate-500">{step.description}</p>
//               </div>
//               {index === 0 && (
//                 <Check size={16} className="ml-auto text-blue-600" />
//               )}
//             </div>
//           ))}
//         </div>

//         {error && (
//           <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//             <AlertCircle size={18} className="mt-0.5 shrink-0" />
//             <p>{error}</p>
//             <button
//               onClick={() => setError("")}
//               className="ml-auto"
//               aria-label="Dismiss error"
//             >
//               <X size={16} />
//             </button>
//           </div>
//         )}

//         <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
//           {/* Main form */}
//           <div className="space-y-6">
//             {/* Campaign details */}
//             <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//               <SectionHeading
//                 number="01"
//                 title="Campaign details"
//                 description="Give your campaign a clear internal name and select its objective."
//               />

//               <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//                 <div className="md:col-span-2">
//                   <label htmlFor="campaignName" className={labelClass}>
//                     Campaign name <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     id="campaignName"
//                     value={campaignName}
//                     onChange={(e) => setCampaignName(e.target.value)}
//                     placeholder="e.g. November Personal Loan Outreach"
//                     className={inputClass}
//                     maxLength={100}
//                   />
//                   <div className="mt-2 flex justify-between gap-3 text-xs text-slate-400">
//                     <span>Only visible to your team.</span>
//                     <span>{campaignName.length}/100</span>
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="objective" className={labelClass}>
//                     Campaign objective
//                   </label>
//                   <div className="relative">
//                     <select
//                       id="objective"
//                       value={objective}
//                       onChange={(e) => setObjective(e.target.value)}
//                       className={`${inputClass} appearance-none pr-10`}
//                     >
//                       <option value="lead-generation">Lead generation</option>
//                       <option value="product-awareness">Product awareness</option>
//                       <option value="follow-up">Lead follow-up</option>
//                       <option value="customer-engagement">Customer engagement</option>
//                     </select>
//                     <ChevronDown
//                       size={16}
//                       className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-400"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className={labelClass}>Messaging channel</label>
//                   <div className="mt-2 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
//                     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
//                       <MessageCircle size={21} />
//                     </div>
//                     <div className="min-w-0 flex-1">
//                       <p className="text-sm font-bold text-slate-900">WhatsApp</p>
//                       <p className="mt-0.5 text-xs text-slate-500">
//                         Meta Business Platform
//                       </p>
//                     </div>
//                     <CheckCircle2 size={18} className="text-emerald-600" />
//                   </div>
//                 </div>
//               </div>
//             </section>

//             {/* Audience */}
//             <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//               <SectionHeading
//                 number="02"
//                 title="Choose your audience"
//                 description="Select the contact segment for this campaign. Only eligible, opted-in contacts should be included."
//               />

//               <div className="space-y-3">
//                 {audienceOptions.map((option) => {
//                   const active = audience === option.id;

//                   return (
//                     <button
//                       key={option.id}
//                       type="button"
//                       onClick={() => setAudience(option.id)}
//                       className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
//                         active
//                           ? "border-blue-300 bg-blue-50/60 ring-2 ring-blue-500/10"
//                           : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
//                       }`}
//                     >
//                       <div
//                         className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
//                           active
//                             ? "border-blue-600 bg-blue-600 text-white"
//                             : "border-slate-300 bg-white"
//                         }`}
//                       >
//                         {active && <Check size={12} />}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex flex-wrap items-center gap-2">
//                           <p className="text-sm font-bold text-slate-900">
//                             {option.name}
//                           </p>
//                           {option.id === "all-consented" && (
//                             <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
//                               Consent filtered
//                             </span>
//                           )}
//                         </div>
//                         <p className="mt-1 text-xs leading-5 text-slate-500">
//                           {option.description}
//                         </p>
//                       </div>
//                       <Users size={18} className="mt-0.5 shrink-0 text-slate-400" />
//                     </button>
//                   );
//                 })}
//               </div>

//               <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
//                 <Info size={18} className="mt-0.5 shrink-0 text-amber-700" />
//                 <div>
//                   <p className="text-sm font-semibold text-amber-900">
//                     Audience count not connected
//                   </p>
//                   <p className="mt-1 text-xs leading-5 text-amber-800">
//                     Contact totals will appear once your CRM database is
//                     connected. The selected segment is not yet being queried
//                     against real contacts.
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* Message template */}
//             <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//               <SectionHeading
//                 number="03"
//                 title="Message content"
//                 description="Choose an approved WhatsApp template and preview the personalised message."
//               />

//               <div>
//                 <label htmlFor="template" className={labelClass}>
//                   WhatsApp template <span className="text-red-500">*</span>
//                 </label>
//                 <div className="relative">
//                   <select
//                     id="template"
//                     value={templateId}
//                     onChange={(e) => {
//                       setTemplateId(e.target.value);
//                       setTemplateConfirmed(false);
//                     }}
//                     className={`${inputClass} appearance-none pr-10`}
//                   >
//                     {templates.map((template) => (
//                       <option key={template.id} value={template.id}>
//                         {template.name} — {template.language}
//                       </option>
//                     ))}
//                   </select>
//                   <ChevronDown
//                     size={16}
//                     className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-400"
//                   />
//                 </div>
//                 <div className="mt-3 flex flex-wrap gap-2">
//                   <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
//                     {selectedTemplate.category}
//                   </span>
//                   <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
//                     {selectedTemplate.language}
//                   </span>
//                   <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
//                     Demo template
//                   </span>
//                 </div>
//                 <p className="mt-3 text-xs leading-5 text-slate-500">
//                   These are sample templates for layout purposes, not verified
//                   Meta-approved templates. Replace them with template names
//                   retrieved from your connected WhatsApp Business Account.
//                 </p>
//               </div>

//               <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
//                 <div>
//                   <label htmlFor="customerName" className={labelClass}>
//                     Sample customer name
//                   </label>
//                   <input
//                     id="customerName"
//                     value={customerName}
//                     onChange={(e) => setCustomerName(e.target.value)}
//                     placeholder="Customer"
//                     className={inputClass}
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="websiteUrl" className={labelClass}>
//                     Website URL
//                   </label>
//                   <input
//                     id="websiteUrl"
//                     value={websiteUrl}
//                     onChange={(e) => setWebsiteUrl(e.target.value)}
//                     placeholder="https://www.aaryaloans.com"
//                     className={inputClass}
//                   />
//                 </div>
//               </div>

//               <div className="mt-5">
//                 <label htmlFor="notes" className={labelClass}>
//                   Internal campaign notes{" "}
//                   <span className="font-normal text-slate-400">(optional)</span>
//                 </label>
//                 <textarea
//                   id="notes"
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                   rows={3}
//                   maxLength={500}
//                   placeholder="Add a note for your team about the campaign..."
//                   className={`${inputClass} resize-y`}
//                 />
//               </div>

//               <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
//                 <input
//                   id="templateConfirmed"
//                   type="checkbox"
//                   checked={templateConfirmed}
//                   onChange={(e) => setTemplateConfirmed(e.target.checked)}
//                   className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
//                 />
//                 <label
//                   htmlFor="templateConfirmed"
//                   className="cursor-pointer text-sm leading-6 text-slate-600"
//                 >
//                   I will use a template that is approved and available in the
//                   connected Meta WhatsApp Business Account before sending.
//                 </label>
//               </div>
//             </section>

//             {/* Scheduling */}
//             <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//               <SectionHeading
//                 number="04"
//                 title="Schedule your campaign"
//                 description="Choose when you want your campaign to be considered for launch."
//               />

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                 <button
//                   type="button"
//                   onClick={() => setScheduleType("now")}
//                   className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
//                     scheduleType === "now"
//                       ? "border-blue-300 bg-blue-50/60 ring-2 ring-blue-500/10"
//                       : "border-slate-200 hover:bg-slate-50"
//                   }`}
//                 >
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
//                     <Send size={19} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-bold text-slate-900">
//                       Prepare for launch
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-slate-500">
//                       Configure now and submit for backend processing.
//                     </p>
//                   </div>
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => setScheduleType("scheduled")}
//                   className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
//                     scheduleType === "scheduled"
//                       ? "border-blue-300 bg-blue-50/60 ring-2 ring-blue-500/10"
//                       : "border-slate-200 hover:bg-slate-50"
//                   }`}
//                 >
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
//                     <CalendarClock size={19} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-bold text-slate-900">
//                       Schedule for later
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-slate-500">
//                       Set a future date and time.
//                     </p>
//                   </div>
//                 </button>
//               </div>

//               {scheduleType === "scheduled" && (
//                 <div className="mt-5">
//                   <label htmlFor="scheduledAt" className={labelClass}>
//                     Scheduled date and time
//                   </label>
//                   <input
//                     id="scheduledAt"
//                     type="datetime-local"
//                     value={scheduledAt}
//                     onChange={(e) => setScheduledAt(e.target.value)}
//                     min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
//                       .toISOString()
//                       .slice(0, 16)}
//                     className={inputClass}
//                   />
//                   <p className="mt-2 text-xs text-slate-500">
//                     Uses your browser&apos;s local time. Scheduling will only
//                     work after a backend scheduler has been implemented.
//                   </p>
//                 </div>
//               )}
//             </section>

//             {/* Consent and compliance */}
//             <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
//               <SectionHeading
//                 number="05"
//                 title="Consent & compliance"
//                 description="Confirm the safeguards required before any promotional WhatsApp message is sent."
//               />

//               <div className="space-y-4">
//                 <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
//                   <ShieldCheck
//                     size={21}
//                     className="mt-0.5 shrink-0 text-emerald-700"
//                   />
//                   <div>
//                     <p className="text-sm font-bold text-slate-900">
//                       Protect your contact list
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-slate-600">
//                       Use contacts who have explicitly opted in to receive
//                       relevant WhatsApp messages. Exclude contacts who opted
//                       out, blocked your business, or are otherwise ineligible.
//                     </p>
//                   </div>
//                 </div>

//                 <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50">
//                   <input
//                     type="checkbox"
//                     checked={consentConfirmed}
//                     onChange={(e) => setConsentConfirmed(e.target.checked)}
//                     className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
//                   />
//                   <span className="text-sm leading-6 text-slate-600">
//                     I confirm that the intended audience has valid WhatsApp
//                     opt-in for the relevant message type, and that opt-outs
//                     and suppressed contacts will be excluded before sending.
//                   </span>
//                 </label>
//               </div>
//             </section>

//             {/* Bottom actions */}
//             <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
//               <Link
//                 href="/admin/campaigns"
//                 className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
//               >
//                 <ArrowLeft size={16} />
//                 Cancel
//               </Link>

//               <button
//                 type="button"
//                 onClick={handleReview}
//                 className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
//               >
//                 Review campaign
//                 <ArrowRight size={17} />
//               </button>
//             </div>
//           </div>

//           {/* Live preview sidebar */}
//           <aside className="space-y-5 xl:sticky xl:top-6">
//             <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
//               <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-5 text-white">
//                 <div className="flex items-center justify-between">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
//                     <Eye size={20} />
//                   </div>
//                   <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-100">
//                     Live preview
//                   </span>
//                 </div>
//                 <h2 className="mt-4 text-lg font-bold">Message preview</h2>
//                 <p className="mt-1 text-sm text-slate-300">
//                   See how the selected template reads.
//                 </p>
//               </div>

//               <div className="bg-[#f0f2ed] p-4 sm:p-5">
//                 <div className="mb-4 flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
//                     <MessageCircle size={21} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-bold text-slate-900">
//                       Aarya Loans Solution
//                     </p>
//                     <p className="mt-0.5 text-xs text-slate-500">
//                       Business account · Preview
//                     </p>
//                   </div>
//                 </div>

//                 <div className="rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
//                   <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-700">
//                     <MessageSquareText size={14} className="text-emerald-600" />
//                     {selectedTemplate.name}
//                   </div>
//                   <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
//                     {previewMessage}
//                   </p>
//                   <p className="mt-3 text-right text-[10px] text-slate-400">
//                     Template preview
//                   </p>
//                 </div>

//                 <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">
//                   Illustrative preview only. Actual rendering depends on the
//                   approved Meta template.
//                 </p>
//               </div>
//             </div>

//             {/* Campaign summary */}
//             <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
//               <h3 className="text-sm font-bold text-slate-900">
//                 Campaign summary
//               </h3>

//               <div className="mt-4 space-y-4">
//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                     <FileText size={17} />
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="text-xs text-slate-400">Campaign name</p>
//                     <p className="mt-1 break-words text-sm font-semibold text-slate-800">
//                       {campaignName.trim() || "Untitled campaign"}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
//                     <Users size={17} />
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="text-xs text-slate-400">Audience</p>
//                     <p className="mt-1 text-sm font-semibold text-slate-800">
//                       {selectedAudience.name}
//                     </p>
//                     <p className="mt-1 text-xs text-slate-500">
//                       Contact count pending database integration
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
//                     <MessageCircle size={17} />
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="text-xs text-slate-400">Message template</p>
//                     <p className="mt-1 text-sm font-semibold text-slate-800">
//                       {selectedTemplate.name}
//                     </p>
//                     <p className="mt-1 text-xs text-slate-500">
//                       {selectedTemplate.language} · {selectedTemplate.category}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
//                     <Clock3 size={17} />
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="text-xs text-slate-400">Launch timing</p>
//                     <p className="mt-1 text-sm font-semibold text-slate-800">
//                       {scheduleType === "now" ? "Prepare for launch" : "Scheduled"}
//                     </p>
//                     {scheduleType === "scheduled" && scheduledAt && (
//                       <p className="mt-1 text-xs text-slate-500">
//                         {new Date(scheduledAt).toLocaleString()}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-5 border-t border-slate-100 pt-4">
//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-slate-500">Audience size</span>
//                   <span className="font-bold text-slate-900">Not connected</span>
//                 </div>
//                 <div className="mt-3 flex items-center justify-between text-sm">
//                   <span className="text-slate-500">Estimated cost</span>
//                   <span className="font-bold text-slate-900">Not available</span>
//                 </div>
//               </div>

//               <div className="mt-5 rounded-xl bg-slate-50 p-3">
//                 <div className="flex items-start gap-2">
//                   <WalletCards size={16} className="mt-0.5 shrink-0 text-slate-500" />
//                   <p className="text-xs leading-5 text-slate-500">
//                     Delivery estimates and WhatsApp charges will be calculated
//                     after the Meta API and billing data are connected.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Help */}
//             <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
//               <div className="flex items-start gap-3">
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
//                   <Phone size={17} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-900">
//                     Before you launch
//                   </p>
//                   <p className="mt-1 text-xs leading-5 text-slate-600">
//                     Verify your WhatsApp Business Account, approved template,
//                     recipient opt-in, and suppression rules. Never promise
//                     guaranteed loan approval in a marketing message.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </div>

//       {/* Review modal */}
//       {reviewOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
//           onClick={() => setReviewOpen(false)}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="review-title"
//             className="my-auto w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-start justify-between gap-4">
//               <div>
//                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
//                   <CheckCircle2 size={24} />
//                 </div>
//                 <h2
//                   id="review-title"
//                   className="mt-4 text-xl font-bold text-slate-900"
//                 >
//                   Review your campaign
//                 </h2>
//                 <p className="mt-2 text-sm leading-6 text-slate-500">
//                   Check the details below before preparing your campaign
//                   configuration.
//                 </p>
//               </div>
//               <button
//                 onClick={() => setReviewOpen(false)}
//                 className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//                 aria-label="Close review"
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 p-4">
//               <div>
//                 <p className="text-xs text-slate-400">Campaign</p>
//                 <p className="mt-1 text-sm font-bold text-slate-900">
//                   {campaignName}
//                 </p>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-xs text-slate-400">Audience</p>
//                   <p className="mt-1 text-sm font-semibold text-slate-800">
//                     {selectedAudience.name}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-xs text-slate-400">Template</p>
//                   <p className="mt-1 text-sm font-semibold text-slate-800">
//                     {selectedTemplate.name}
//                   </p>
//                 </div>
//               </div>
//               <div>
//                 <p className="text-xs text-slate-400">Timing</p>
//                 <p className="mt-1 text-sm font-semibold text-slate-800">
//                   {scheduleType === "scheduled" && scheduledAt
//                     ? new Date(scheduledAt).toLocaleString()
//                     : "Prepare for launch"}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
//               <AlertCircle size={19} className="mt-0.5 shrink-0 text-amber-700" />
//               <p className="text-xs leading-5 text-amber-900">
//                 This demo does not send messages or schedule delivery with
//                 Meta. A secure backend must validate the actual template,
//                 contact consent, audience eligibility, and API configuration.
//               </p>
//             </div>

//             <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
//               <button
//                 onClick={() => setReviewOpen(false)}
//                 className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//               >
//                 Go back
//               </button>
//               <button
//                 onClick={handleConfirmCampaign}
//                 disabled={!canReview || saving}
//                 className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {saving ? "Preparing..." : "Confirm configuration"}
//                 {!saving && <ArrowRight size={16} />}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Eye,
  FileText,
  Info,
  LoaderCircle,
  MessageCircle,
  MessageSquareText,
  Phone,
  RefreshCw,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import { api } from "@/lib/api-client";
import {
  SEGMENTS,
  formatDateTime,
  formatNumber,
  getBodyVariables,
  renderTemplate,
} from "@/lib/campaign-ui";

/* ------------------------------------------------------------------ */
/* Types and constants                                                 */
/* ------------------------------------------------------------------ */

type ApiTemplate = {
  id: number;
  name: string;
  language: string;
  category: string;
  status: string;
  headerType: string | null;
  headerText: string | null;
  bodyText: string;
  footerText: string | null;
  components: unknown;
};

type AudienceCount = { total: number; eligible: number; skipped: number };

type CreateResponse = {
  data: { id: number };
  eligibleContacts: number;
  launch: "started" | "scheduled" | null;
  launchError: string | null;
};

type SuccessState = {
  id: number;
  mode: "started" | "scheduled" | "draft";
  eligible: number;
  launchError: string | null;
};

const AUDIENCE_OPTIONS = [
  ...SEGMENTS.map((segment) => ({
    value: segment.value,
    label: `${segment.label} Prospects`,
    description: `Contacts in the ${segment.label.toLowerCase()} segment`,
  })),
  {
    value: "ALL",
    label: "All Eligible Contacts",
    description: "Every active contact with recorded WhatsApp consent",
  },
];

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const labelClass = "text-sm font-semibold text-slate-700";

/** Why a template can't be used for campaigns yet (mirrors the server checks). */
function unsupportedReason(template: ApiTemplate): string | null {
  if (template.category === "AUTHENTICATION") {
    return "authentication templates are not supported";
  }

  if (template.headerType && template.headerType !== "TEXT") {
    return `${template.headerType.toLowerCase()} header not supported yet`;
  }

  if (template.headerText && /\{\{/.test(template.headerText)) {
    return "variables in header not supported yet";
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

  if (unsupportedComponent) return "dynamic buttons not supported yet";

  if (getBodyVariables(template.bodyText).some((v) => !/^\d+$/.test(v))) {
    return "named variables not supported yet";
  }

  return null;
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

function SectionHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
        {number}
      </div>
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CreateCampaignPage() {
  // Server data
  const [templates, setTemplates] = useState<ApiTemplate[]>([]);
  const [templatesLoading, setTemplatesLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [counts, setCounts] = useState<Record<string, AudienceCount>>({});

  // Form
  const [campaignName, setCampaignName] = useState("");
  const [objective, setObjective] = useState("lead-generation");
  const [audience, setAudience] = useState("PERSONAL_LOAN");
  const [templateId, setTemplateId] = useState<number | null>(null);
  const [variableValues, setVariableValues] = useState<string[]>([]);
  const [scheduleType, setScheduleType] = useState<"now" | "scheduled">("now");
  const [scheduledAt, setScheduledAt] = useState("");
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [previewConfirmed, setPreviewConfirmed] = useState(false);

  // UI
  const [reviewOpen, setReviewOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<SuccessState | null>(null);

  const selectedTemplate = useMemo(
    () => templates.find((template) => template.id === templateId) ?? null,
    [templates, templateId],
  );

  const variableKeys = useMemo(
    () => (selectedTemplate ? getBodyVariables(selectedTemplate.bodyText) : []),
    [selectedTemplate],
  );

  const selectedAudience =
    AUDIENCE_OPTIONS.find((option) => option.value === audience) ??
    AUDIENCE_OPTIONS[0];

  const audienceCount = counts[audience] ?? null;
  const buttons = templateButtons(selectedTemplate);
  const hasSendableTemplate = templates.some((t) => !unsupportedReason(t));

  /* ---------------------------- data loading ---------------------------- */

  async function loadTemplates() {
    setTemplatesLoading(true);

    try {
      const res = await api<{ data: ApiTemplate[] }>(
        "/api/admins/whatsapp/templates?status=APPROVED&limit=100",
      );
      setTemplates(res.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load WhatsApp templates.",
      );
    } finally {
      setTemplatesLoading(false);
    }
  }

  async function syncTemplates() {
    setSyncing(true);
    setError("");

    try {
      await api("/api/admins/whatsapp/templates/sync", { method: "POST" });
      await loadTemplates();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not sync templates from Meta.",
      );
    } finally {
      setSyncing(false);
    }
  }

  useEffect(() => {
    loadTemplates();
  }, []);

  // Contact counts for every audience option.
  useEffect(() => {
    let cancelled = false;

    Promise.all(
      AUDIENCE_OPTIONS.map(async (option) => {
        try {
          const query =
            option.value === "ALL" ? "" : `?segment=${option.value}`;
          const res = await api<AudienceCount>(
            `/api/campaigns/audience-preview${query}`,
          );
          return [option.value, res] as const;
        } catch {
          return null;
        }
      }),
    ).then((results) => {
      if (cancelled) return;

      const next: Record<string, AudienceCount> = {};
      for (const item of results) {
        if (item) next[item[0]] = item[1];
      }
      setCounts(next);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  function selectTemplate(template: ApiTemplate) {
    setTemplateId(template.id);
    setPreviewConfirmed(false);

    // First variable is usually the customer's name.
    setVariableValues(
      getBodyVariables(template.bodyText).map((_, index) =>
        index === 0 ? "{{name}}" : "",
      ),
    );
  }

  // Pick the first usable template once they load.
  useEffect(() => {
    if (templateId !== null) return;

    const first = templates.find((t) => !unsupportedReason(t));
    if (first) selectTemplate(first);
  }, [templates, templateId]);

  /* ------------------------------ preview ------------------------------- */

  const previewBody = selectedTemplate
    ? renderTemplate(selectedTemplate.bodyText, variableValues)
    : "";
  const previewHeader = selectedTemplate?.headerText
    ? renderTemplate(selectedTemplate.headerText, variableValues)
    : "";
  const previewFooter = selectedTemplate?.footerText ?? "";

  /* ----------------------------- validation ----------------------------- */

  function validateBasics(): string | null {
    if (campaignName.trim().length < 3) {
      return "Enter a campaign name with at least 3 characters.";
    }

    if (!selectedTemplate) return "Choose a WhatsApp template.";

    if (variableKeys.some((_, index) => !variableValues[index]?.trim())) {
      return "Fill in every template variable.";
    }

    if (scheduleType === "scheduled") {
      if (
        !scheduledAt ||
        new Date(scheduledAt).getTime() < Date.now() + 60_000
      ) {
        return "Choose a date and time at least one minute in the future.";
      }
    }

    return null;
  }

  function handleReview() {
    setError("");

    const problem = validateBasics();
    if (problem) {
      setError(problem);
      return;
    }

    if (audienceCount && audienceCount.eligible === 0) {
      setError(
        "No eligible contacts in this audience. Contacts must be active and have recorded WhatsApp opt-in consent.",
      );
      return;
    }

    if (!consentConfirmed || !previewConfirmed) {
      setError(
        "Please confirm the consent statement and that you reviewed the message preview.",
      );
      return;
    }

    setReviewOpen(true);
  }

  /* ------------------------------ submitting ---------------------------- */

  async function submit(launch: boolean) {
    setError("");

    const problem = validateBasics();
    if (problem) {
      setReviewOpen(false);
      setError(problem);
      return;
    }

    setSaving(true);

    try {
      const res = await api<CreateResponse>("/api/campaigns", {
        method: "POST",
        json: {
          campaignName: campaignName.trim(),
          objective,
          audienceSegment: audience,
          templateId,
          templateParams: variableValues.map((value) => value.trim()),
          scheduleType:
            scheduleType === "scheduled" ? "SCHEDULED" : "IMMEDIATE",
          scheduledAt:
            scheduleType === "scheduled"
              ? new Date(scheduledAt).toISOString()
              : undefined,
          launch,
        },
      });

      setReviewOpen(false);
      setSuccess({
        id: res.data.id,
        mode: res.launch ?? "draft",
        eligible: res.eligibleContacts,
        launchError: res.launchError,
      });
    } catch (err) {
      setReviewOpen(false);
      setError(
        err instanceof Error ? err.message : "Unable to create the campaign.",
      );
    } finally {
      setSaving(false);
    }
  }

  function resetForm() {
    setSuccess(null);
    setCampaignName("");
    setScheduleType("now");
    setScheduledAt("");
    setConsentConfirmed(false);
    setPreviewConfirmed(false);
    setError("");

    if (selectedTemplate) selectTemplate(selectedTemplate);
  }

  /* ----------------------------- success view --------------------------- */

  if (success) {
    const title =
      success.mode === "started"
        ? "Campaign started"
        : success.mode === "scheduled"
          ? "Campaign scheduled"
          : "Draft saved";

    const message =
      success.mode === "started"
        ? `Messages are being sent to ${formatNumber(success.eligible)} eligible contacts. Open the delivery report to watch sent and failed messages live.`
        : success.mode === "scheduled"
          ? `This campaign will start automatically at ${
              scheduledAt
                ? formatDateTime(new Date(scheduledAt).toISOString())
                : "the scheduled time"
            }. It will reach about ${formatNumber(success.eligible)} eligible contacts.`
          : "Your campaign was saved as a draft. You can launch it later from the campaigns list.";

    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[75vh] max-w-xl items-center">
          <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={32} />
            </div>
            <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              {message}
            </p>

            {success.launchError && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left">
                <AlertCircle
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <p className="text-xs leading-5 text-amber-900">
                  The campaign was saved as a draft, but it could not be
                  started: {success.launchError}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/admin/campaigns/${success.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {success.mode === "started"
                  ? "View delivery report"
                  : "Open campaign"}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/admin/campaigns"
                className="flex flex-1 items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                All campaigns
              </Link>
            </div>

            <button
              type="button"
              onClick={resetForm}
              className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-800"
            >
              Create another campaign
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* -------------------------------- render ------------------------------ */

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-900">
      <div className="mx-auto max-w-[1600px] py-6 lg:py-8">
        {/* Page header */}
        <div className="mb-7">
          <Link
            href="/admin/campaigns"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft size={16} />
            Back to campaigns
          </Link>

          <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <Sparkles size={14} />
                CAMPAIGN STUDIO
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Create campaign
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Build a compliant WhatsApp campaign, choose your audience, and
                review the message before launch.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Draft mode
              </div>
              <button
                type="button"
                onClick={() => submit(false)}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
              >
                {saving ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <Save size={16} />
                )}
                Save draft
              </button>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "Campaign details",
              description: "Name and audience",
            },
            {
              number: "02",
              title: "Message content",
              description: "Template and preview",
            },
            {
              number: "03",
              title: "Schedule & review",
              description: "Timing and compliance",
            },
          ].map((step, index) => (
            <div
              key={step.number}
              className={`flex items-center gap-3 rounded-2xl border p-4 ${
                index === 0
                  ? "border-blue-200 bg-blue-50/70"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                  index === 0
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {step.number}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{step.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {step.description}
                </p>
              </div>
              {index === 0 && (
                <Check size={16} className="ml-auto text-blue-600" />
              )}
            </div>
          ))}
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
            <button
              type="button"
              onClick={() => setError("")}
              className="ml-auto"
              aria-label="Dismiss error"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
          {/* Main form */}
          <div className="space-y-6">
            {/* Campaign details */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <SectionHeading
                number="01"
                title="Campaign details"
                description="Give your campaign a clear internal name and select its objective."
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label htmlFor="campaignName" className={labelClass}>
                    Campaign name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="campaignName"
                    value={campaignName}
                    onChange={(e) => setCampaignName(e.target.value)}
                    placeholder="e.g. November Personal Loan Outreach"
                    className={inputClass}
                    maxLength={100}
                  />
                  <div className="mt-2 flex justify-between gap-3 text-xs text-slate-400">
                    <span>Only visible to your team.</span>
                    <span>{campaignName.length}/100</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="objective" className={labelClass}>
                    Campaign objective
                  </label>
                  <div className="relative">
                    <select
                      id="objective"
                      value={objective}
                      onChange={(e) => setObjective(e.target.value)}
                      className={`${inputClass} appearance-none pr-10`}
                    >
                      <option value="lead-generation">Lead generation</option>
                      <option value="product-awareness">
                        Product awareness
                      </option>
                      <option value="follow-up">Lead follow-up</option>
                      <option value="customer-engagement">
                        Customer engagement
                      </option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Messaging channel</label>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <MessageCircle size={21} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Meta Business Platform
                      </p>
                    </div>
                    <CheckCircle2 size={18} className="text-emerald-600" />
                  </div>
                </div>
              </div>
            </section>

            {/* Audience */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <SectionHeading
                number="02"
                title="Choose your audience"
                description="Select the loan category for this campaign. Only active contacts with recorded opt-in consent are messaged."
              />

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {AUDIENCE_OPTIONS.map((option) => {
                  const active = audience === option.value;
                  const count = counts[option.value];

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setAudience(option.value)}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-blue-300 bg-blue-50/60 ring-2 ring-blue-500/10"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {active && <Check size={12} />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-slate-900">
                            {option.label}
                          </p>
                          {option.value === "ALL" && (
                            <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                              Consent filtered
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {option.description}
                        </p>
                        <p className="mt-2 text-xs font-semibold text-slate-700">
                          {count
                            ? `${formatNumber(count.eligible)} eligible of ${formatNumber(count.total)}`
                            : "Counting..."}
                        </p>
                      </div>
                      <Users
                        size={18}
                        className="mt-0.5 shrink-0 text-slate-400"
                      />
                    </button>
                  );
                })}
              </div>

              {audienceCount && audienceCount.eligible === 0 && (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <Info size={18} className="mt-0.5 shrink-0 text-amber-700" />
                  <div>
                    <p className="text-sm font-semibold text-amber-900">
                      No eligible contacts in this audience
                    </p>
                    <p className="mt-1 text-xs leading-5 text-amber-800">
                      Contacts must be active and have WhatsApp opt-in consent
                      recorded. Record consent from the Contacts page.
                    </p>
                  </div>
                </div>
              )}

              {audienceCount &&
                audienceCount.skipped > 0 &&
                audienceCount.eligible > 0 && (
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    {formatNumber(audienceCount.skipped)} contact
                    {audienceCount.skipped !== 1 ? "s" : ""} in this audience
                    will be skipped because they are inactive or have no
                    recorded opt-in.
                  </p>
                )}
            </section>

            {/* Message template */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <SectionHeading
                number="03"
                title="Message content"
                description="Choose an approved WhatsApp template and fill in its variables."
              />

              {templatesLoading ? (
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                  <LoaderCircle size={18} className="animate-spin" />
                  Loading approved templates...
                </div>
              ) : templates.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-800">
                    No approved templates yet
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Fetch your templates from your Meta WhatsApp Business
                    account. Only approved templates can be used.
                  </p>
                  <button
                    type="button"
                    onClick={syncTemplates}
                    disabled={syncing}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                  >
                    <RefreshCw
                      size={15}
                      className={syncing ? "animate-spin" : ""}
                    />
                    Sync templates from Meta
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor="template" className={labelClass}>
                        WhatsApp template{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={syncTemplates}
                        disabled={syncing}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 disabled:opacity-60"
                      >
                        <RefreshCw
                          size={13}
                          className={syncing ? "animate-spin" : ""}
                        />
                        Sync from Meta
                      </button>
                    </div>
                    <div className="relative">
                      <select
                        id="template"
                        value={templateId ?? ""}
                        onChange={(e) => {
                          const template = templates.find(
                            (t) => t.id === Number(e.target.value),
                          );
                          if (template) selectTemplate(template);
                        }}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        {templates.map((template) => {
                          const reason = unsupportedReason(template);

                          return (
                            <option
                              key={template.id}
                              value={template.id}
                              disabled={!!reason}
                            >
                              {template.name} — {template.language}
                              {reason ? ` (${reason})` : ""}
                            </option>
                          );
                        })}
                      </select>
                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-400"
                      />
                    </div>

                    {selectedTemplate && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {selectedTemplate.category}
                        </span>
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {selectedTemplate.language}
                        </span>
                        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                          Approved by Meta
                        </span>
                      </div>
                    )}

                    {!hasSendableTemplate && (
                      <p className="mt-3 text-xs leading-5 text-amber-700">
                        None of your approved templates can be used yet.
                        Text-only templates (no image/video header or dynamic
                        buttons) work best.
                      </p>
                    )}
                  </div>

                  {selectedTemplate && variableKeys.length > 0 && (
                    <div className="mt-6">
                      <p className={labelClass}>Template variables</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Type{" "}
                        <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700">
                          {"{{name}}"}
                        </code>{" "}
                        to insert each contact&apos;s own name.
                      </p>

                      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {variableKeys.map((key, index) => (
                          <div key={key}>
                            <label
                              htmlFor={`variable-${key}`}
                              className="text-xs font-semibold text-slate-600"
                            >
                              Variable {`{{${key}}}`}
                            </label>
                            <input
                              id={`variable-${key}`}
                              value={variableValues[index] ?? ""}
                              onChange={(e) => {
                                const next = [...variableValues];
                                next[index] = e.target.value;
                                setVariableValues(next);
                                setPreviewConfirmed(false);
                              }}
                              placeholder={
                                index === 0
                                  ? "{{name}}"
                                  : "Value for this variable"
                              }
                              className={inputClass}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <input
                      id="previewConfirmed"
                      type="checkbox"
                      checked={previewConfirmed}
                      onChange={(e) => setPreviewConfirmed(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
                    />
                    <label
                      htmlFor="previewConfirmed"
                      className="cursor-pointer text-sm leading-6 text-slate-600"
                    >
                      I have reviewed the message preview and the variable
                      values.
                    </label>
                  </div>
                </>
              )}
            </section>

            {/* Scheduling */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <SectionHeading
                number="04"
                title="Schedule your campaign"
                description="Choose when the campaign should start."
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setScheduleType("now")}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    scheduleType === "now"
                      ? "border-blue-300 bg-blue-50/60 ring-2 ring-blue-500/10"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <Send size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Send now</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Start sending as soon as you confirm.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScheduleType("scheduled")}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    scheduleType === "scheduled"
                      ? "border-blue-300 bg-blue-50/60 ring-2 ring-blue-500/10"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <CalendarClock size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Schedule for later
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Set a future date and time.
                    </p>
                  </div>
                </button>
              </div>

              {scheduleType === "scheduled" && (
                <div className="mt-5">
                  <label htmlFor="scheduledAt" className={labelClass}>
                    Scheduled date and time
                  </label>
                  <input
                    id="scheduledAt"
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                    min={new Date(
                      Date.now() - new Date().getTimezoneOffset() * 60000,
                    )
                      .toISOString()
                      .slice(0, 16)}
                    className={inputClass}
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Uses your browser&apos;s local time. Scheduled campaigns
                    start within about a minute of this time.
                  </p>
                </div>
              )}
            </section>

            {/* Consent and compliance */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <SectionHeading
                number="05"
                title="Consent & compliance"
                description="Confirm the safeguards required before any promotional WhatsApp message is sent."
              />

              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <ShieldCheck
                    size={21}
                    className="mt-0.5 shrink-0 text-emerald-700"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Protect your contact list
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      The system automatically skips contacts who are inactive,
                      blocked, opted out, or have no recorded consent.
                    </p>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={consentConfirmed}
                    onChange={(e) => setConsentConfirmed(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
                  />
                  <span className="text-sm leading-6 text-slate-600">
                    I confirm that the opt-in consent recorded for these
                    contacts is genuine, and that this message is relevant to
                    them.
                  </span>
                </label>
              </div>
            </section>

            {/* Bottom actions */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/admin/campaigns"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <ArrowLeft size={16} />
                Cancel
              </Link>

              <button
                type="button"
                onClick={handleReview}
                disabled={!selectedTemplate}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Review campaign
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          {/* Live preview sidebar */}
          <aside className="space-y-5 xl:sticky xl:top-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Eye size={20} />
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-100">
                    Live preview
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold">Message preview</h2>
                <p className="mt-1 text-sm text-slate-300">
                  How the message will read for a contact.
                </p>
              </div>

              <div className="bg-[#f0f2ed] p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <MessageCircle size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Aarya Loans Solution
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Business account · Preview
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <MessageSquareText size={14} className="text-emerald-600" />
                    {selectedTemplate?.name ?? "No template selected"}
                  </div>

                  {previewHeader && (
                    <p className="mb-2 text-sm font-bold text-slate-800">
                      {previewHeader}
                    </p>
                  )}

                  <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                    {previewBody || "Select a template to see the message."}
                  </p>

                  {previewFooter && (
                    <p className="mt-3 text-xs text-slate-400">
                      {previewFooter}
                    </p>
                  )}

                  <p className="mt-3 text-right text-[10px] text-slate-400">
                    {"{{name}}"} shows as “Customer” here
                  </p>
                </div>

                {buttons.length > 0 && (
                  <div className="mt-2 space-y-2">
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
                  The final message is rendered by WhatsApp from the approved
                  template.
                </p>
              </div>
            </div>

            {/* Campaign summary */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900">
                Campaign summary
              </h3>

              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <FileText size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">Campaign name</p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                      {campaignName.trim() || "Untitled campaign"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Users size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">Audience</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedAudience.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {audienceCount
                        ? `${formatNumber(audienceCount.eligible)} eligible contacts`
                        : "Counting contacts..."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MessageCircle size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">Message template</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedTemplate?.name ?? "Not selected"}
                    </p>
                    {selectedTemplate && (
                      <p className="mt-1 text-xs text-slate-500">
                        {selectedTemplate.language} ·{" "}
                        {selectedTemplate.category}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Clock3 size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">Launch timing</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {scheduleType === "now" ? "Send now" : "Scheduled"}
                    </p>
                    {scheduleType === "scheduled" && scheduledAt && (
                      <p className="mt-1 text-xs text-slate-500">
                        {new Date(scheduledAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Messages to send</span>
                  <span className="font-bold text-slate-900">
                    {audienceCount ? formatNumber(audienceCount.eligible) : "—"}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Skipped (not eligible)</span>
                  <span className="font-bold text-slate-900">
                    {audienceCount ? formatNumber(audienceCount.skipped) : "—"}
                  </span>
                </div>
              </div>
            </div>

            {/* Help */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <Phone size={17} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Before you launch
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Check the preview carefully. WhatsApp bills each marketing
                    message, and a campaign can be paused or cancelled from its
                    report page. Never promise guaranteed loan approval in a
                    marketing message.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Review modal */}
      {reviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => !saving && setReviewOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
            className="my-auto w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <CheckCircle2 size={24} />
                </div>
                <h2
                  id="review-title"
                  className="mt-4 text-xl font-bold text-slate-900"
                >
                  Review your campaign
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Check the details below before{" "}
                  {scheduleType === "scheduled" ? "scheduling" : "sending"}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                disabled={saving}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close review"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 p-4">
              <div>
                <p className="text-xs text-slate-400">Campaign</p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {campaignName}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Audience</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {selectedAudience.label}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Template</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {selectedTemplate?.name}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Messages to send</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {audienceCount ? formatNumber(audienceCount.eligible) : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Timing</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {scheduleType === "scheduled" && scheduledAt
                      ? new Date(scheduledAt).toLocaleString()
                      : "Send now"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <AlertCircle
                size={19}
                className="mt-0.5 shrink-0 text-amber-700"
              />
              <p className="text-xs leading-5 text-amber-900">
                {scheduleType === "scheduled"
                  ? "The campaign will start automatically at the scheduled time. You can cancel it before then."
                  : "Real WhatsApp messages will be sent right away. You can pause or cancel from the campaign report, but messages already sent cannot be recalled."}
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                disabled={saving}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Go back
              </button>
              <button
                type="button"
                onClick={() => submit(true)}
                disabled={saving}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Working...
                  </>
                ) : (
                  <>
                    {scheduleType === "scheduled"
                      ? "Schedule campaign"
                      : "Send campaign now"}
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
