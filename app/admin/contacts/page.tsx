// "use client";

// import { useMemo, useRef, useState } from "react";
// import {
//   ArrowDownToLine,
//   ArrowDownUp,
//   ArrowLeft,
//   ArrowRight,
//   Check,
//   CheckCheck,
//   ChevronDown,
//   CircleAlert,
//   Clock3,
//   ContactRound,
//   Download,
//   FileSpreadsheet,
//   Filter,
//   Import,
//   ListFilter,
//   Mail,
//   MessageCircle,
//   MoreHorizontal,
//   Plus,
//   Search,
//   ShieldCheck,
//   SlidersHorizontal,
//   Trash2,
//   Upload,
//   UserRound,
//   Users,
//   X,
// } from "lucide-react";

// type ContactStatus = "Active" | "Pending" | "Unsubscribed";
// type ConsentStatus = "Opted in" | "Not recorded" | "Opted out";

// type Contact = {
//   id: number;
//   name: string;
//   phone: string;
//   email: string;
//   source: string;
//   segment: string;
//   status: ContactStatus;
//   consent: ConsentStatus;
//   added: string;
// };

// const initialContacts: Contact[] = [
//   {
//     id: 1,
//     name: "Rahul Sharma",
//     phone: "+91 98765 43210",
//     email: "rahul.sharma@example.com",
//     source: "Website enquiry",
//     segment: "Personal Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "28 Oct 2026",
//   },
//   {
//     id: 2,
//     name: "Priya Mehta",
//     phone: "+91 98201 12345",
//     email: "priya.mehta@example.com",
//     source: "CSV import",
//     segment: "Home Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "27 Oct 2026",
//   },
//   {
//     id: 3,
//     name: "Amit Verma",
//     phone: "+91 98190 56789",
//     email: "amit.verma@example.com",
//     source: "Referral",
//     segment: "Business Loan",
//     status: "Pending",
//     consent: "Not recorded",
//     added: "26 Oct 2026",
//   },
//   {
//     id: 4,
//     name: "Sneha Kapoor",
//     phone: "+91 98920 67890",
//     email: "sneha.kapoor@example.com",
//     source: "Website enquiry",
//     segment: "Home Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "25 Oct 2026",
//   },
//   {
//     id: 5,
//     name: "Vikram Patel",
//     phone: "+91 97690 23456",
//     email: "vikram.patel@example.com",
//     source: "CSV import",
//     segment: "Loan Against Property",
//     status: "Unsubscribed",
//     consent: "Opted out",
//     added: "24 Oct 2026",
//   },
//   {
//     id: 6,
//     name: "Ananya Das",
//     phone: "+91 98300 11223",
//     email: "ananya.das@example.com",
//     source: "Referral",
//     segment: "Personal Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "23 Oct 2026",
//   },
//   {
//     id: 7,
//     name: "Karan Malhotra",
//     phone: "+91 98111 22334",
//     email: "karan.m@example.com",
//     source: "Website enquiry",
//     segment: "Business Loan",
//     status: "Pending",
//     consent: "Not recorded",
//     added: "22 Oct 2026",
//   },
//   {
//     id: 8,
//     name: "Pooja Nair",
//     phone: "+91 98470 45678",
//     email: "pooja.nair@example.com",
//     source: "CSV import",
//     segment: "Education Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "21 Oct 2026",
//   },
//   {
//     id: 9,
//     name: "Sourav Banerjee",
//     phone: "+91 98310 77889",
//     email: "sourav.b@example.com",
//     source: "Referral",
//     segment: "Car Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "20 Oct 2026",
//   },
//   {
//     id: 10,
//     name: "Neha Gupta",
//     phone: "+91 98710 33445",
//     email: "neha.g@example.com",
//     source: "Website enquiry",
//     segment: "Personal Loan",
//     status: "Unsubscribed",
//     consent: "Opted out",
//     added: "19 Oct 2026",
//   },
//   {
//     id: 11,
//     name: "Arjun Roy",
//     phone: "+91 98360 56781",
//     email: "arjun.roy@example.com",
//     source: "CSV import",
//     segment: "Home Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "18 Oct 2026",
//   },
//   {
//     id: 12,
//     name: "Meera Iyer",
//     phone: "+91 98450 66778",
//     email: "meera.iyer@example.com",
//     source: "Referral",
//     segment: "Business Loan",
//     status: "Active",
//     consent: "Opted in",
//     added: "17 Oct 2026",
//   },
// ];

// const segments = [
//   "Personal Loan",
//   "Home Loan",
//   "Business Loan",
//   "Loan Against Property",
//   "Car Loan",
//   "Education Loan",
// ];

// function initials(name: string) {
//   return name
//     .split(" ")
//     .map((part) => part[0])
//     .slice(0, 2)
//     .join("")
//     .toUpperCase();
// }

// function Avatar({ name, index }: { name: string; index: number }) {
//   const colors = [
//     "bg-blue-50 text-blue-700",
//     "bg-violet-50 text-violet-700",
//     "bg-orange-50 text-orange-700",
//     "bg-emerald-50 text-emerald-700",
//     "bg-rose-50 text-rose-700",
//     "bg-cyan-50 text-cyan-700",
//   ];

//   return (
//     <div
//       className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] text-[11px] font-bold ${
//         colors[index % colors.length]
//       }`}
//     >
//       {initials(name)}
//     </div>
//   );
// }

// function StatusPill({ status }: { status: ContactStatus }) {
//   const styles: Record<ContactStatus, string> = {
//     Active: "bg-emerald-50 text-emerald-700",
//     Pending: "bg-amber-50 text-amber-700",
//     Unsubscribed: "bg-slate-100 text-slate-500",
//   };

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${styles[status]}`}
//     >
//       <span
//         className={`h-1.5 w-1.5 rounded-full ${
//           status === "Active"
//             ? "bg-emerald-500"
//             : status === "Pending"
//               ? "bg-amber-500"
//               : "bg-slate-400"
//         }`}
//       />
//       {status}
//     </span>
//   );
// }

// function ConsentPill({ consent }: { consent: ConsentStatus }) {
//   if (consent === "Opted in") {
//     return (
//       <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-emerald-700">
//         <ShieldCheck size={14} />
//         Opted in
//       </span>
//     );
//   }

//   if (consent === "Opted out") {
//     return (
//       <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-rose-600">
//         <CircleAlert size={14} />
//         Opted out
//       </span>
//     );
//   }

//   return (
//     <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-amber-700">
//       <Clock3 size={13} />
//       Not recorded
//     </span>
//   );
// }

// function downloadCsv(contacts: Contact[]) {
//   const headers = [
//     "Name",
//     "Phone",
//     "Email",
//     "Source",
//     "Segment",
//     "Status",
//     "WhatsApp Consent",
//     "Added",
//   ];

//   const escape = (value: string) =>
//     `"${value.replace(/"/g, '""')}"`;

//   const rows = contacts.map((contact) =>
//     [
//       contact.name,
//       contact.phone,
//       contact.email,
//       contact.source,
//       contact.segment,
//       contact.status,
//       contact.consent,
//       contact.added,
//     ]
//       .map(escape)
//       .join(","),
//   );

//   const csv = [headers.map(escape).join(","), ...rows].join("\r\n");
//   const blob = new Blob(["\uFEFF" + csv], {
//     type: "text/csv;charset=utf-8;",
//   });
//   const url = URL.createObjectURL(blob);
//   const link = document.createElement("a");
//   link.href = url;
//   link.download = "aarya-contacts.csv";
//   link.click();
//   URL.revokeObjectURL(url);
// }

// export default function AllContactsPage() {
//   const [contacts, setContacts] = useState(initialContacts);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All statuses");
//   const [segmentFilter, setSegmentFilter] = useState("All segments");
//   const [consentFilter, setConsentFilter] = useState("All consent");
//   const [selected, setSelected] = useState<number[]>([]);
//   const [page, setPage] = useState(1);
//   const [showImport, setShowImport] = useState(false);
//   const [showAdd, setShowAdd] = useState(false);
//   const [showFilters, setShowFilters] = useState(false);
//   const [notice, setNotice] = useState("");
//   const [fileName, setFileName] = useState("");
//   const [newContact, setNewContact] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     segment: "Personal Loan",
//     consent: "Not recorded" as ConsentStatus,
//   });
//   const [detailContact, setDetailContact] = useState<Contact | null>(null);
//   const fileRef = useRef<HTMLInputElement>(null);

//   const pageSize = 8;

//   const filtered = useMemo(() => {
//     const term = search.trim().toLowerCase();

//     return contacts.filter((contact) => {
//       const matchesSearch =
//         !term ||
//         [
//           contact.name,
//           contact.phone,
//           contact.email,
//           contact.segment,
//           contact.source,
//         ].some((value) => value.toLowerCase().includes(term));

//       const matchesStatus =
//         statusFilter === "All statuses" ||
//         contact.status === statusFilter;

//       const matchesSegment =
//         segmentFilter === "All segments" ||
//         contact.segment === segmentFilter;

//       const matchesConsent =
//         consentFilter === "All consent" ||
//         contact.consent === consentFilter;

//       return (
//         matchesSearch &&
//         matchesStatus &&
//         matchesSegment &&
//         matchesConsent
//       );
//     });
//   }, [contacts, search, statusFilter, segmentFilter, consentFilter]);

//   const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
//   const currentPage = Math.min(page, totalPages);
//   const pageContacts = filtered.slice(
//     (currentPage - 1) * pageSize,
//     currentPage * pageSize,
//   );

//   const selectedOnPage = pageContacts.every((contact) =>
//     selected.includes(contact.id),
//   );

//   const optedInCount = contacts.filter(
//     (contact) => contact.consent === "Opted in",
//   ).length;

//   const activeCount = contacts.filter(
//     (contact) => contact.status === "Active",
//   ).length;

//   function toggleContact(id: number) {
//     setSelected((current) =>
//       current.includes(id)
//         ? current.filter((item) => item !== id)
//         : [...current, id],
//     );
//   }

//   function togglePage() {
//     if (selectedOnPage) {
//       setSelected((current) =>
//         current.filter(
//           (id) => !pageContacts.some((contact) => contact.id === id),
//         ),
//       );
//     } else {
//       setSelected((current) =>
//         Array.from(
//           new Set([...current, ...pageContacts.map((contact) => contact.id)]),
//         ),
//       );
//     }
//   }

//   function addContact(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     const phone = newContact.phone.trim();
//     if (!/^\+?[0-9\s()-]{8,20}$/.test(phone)) {
//       setNotice("Please enter a valid phone number.");
//       return;
//     }

//     const contact: Contact = {
//       id: Math.max(0, ...contacts.map((item) => item.id)) + 1,
//       name: newContact.name.trim(),
//       phone,
//       email: newContact.email.trim(),
//       source: "Manual entry",
//       segment: newContact.segment,
//       status: "Active",
//       consent: newContact.consent,
//       added: new Date().toLocaleDateString("en-GB", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       }),
//     };

//     setContacts((current) => [contact, ...current]);
//     setSearch("");
//     setStatusFilter("All statuses");
//     setSegmentFilter("All segments");
//     setConsentFilter("All consent");
//     setPage(1);
//     setShowAdd(false);
//     setNewContact({
//       name: "",
//       phone: "",
//       email: "",
//       segment: "Personal Loan",
//       consent: "Not recorded",
//     });
//     setNotice("Contact added to this preview.");
//   }

//   function handleFile(file?: File) {
//     if (!file) return;

//     const extension = file.name.split(".").pop()?.toLowerCase();

//     if (!["csv"].includes(extension || "")) {
//       setNotice(
//         "This frontend preview imports CSV only. XLSX support needs a spreadsheet parser and backend import endpoint.",
//       );
//       return;
//     }

//     setFileName(file.name);
//     const reader = new FileReader();

//     reader.onload = () => {
//       try {
//         const text = String(reader.result || "");
//         const lines = text.split(/\r?\n/).filter((line) => line.trim());

//         if (lines.length < 2) {
//           setNotice("The CSV file has no contact rows.");
//           return;
//         }

//         const parseLine = (line: string) => {
//           const values: string[] = [];
//           let current = "";
//           let inQuotes = false;

//           for (let i = 0; i < line.length; i++) {
//             const char = line[i];

//             if (char === '"' && line[i + 1] === '"' && inQuotes) {
//               current += '"';
//               i++;
//             } else if (char === '"') {
//               inQuotes = !inQuotes;
//             } else if (char === "," && !inQuotes) {
//               values.push(current.trim());
//               current = "";
//             } else {
//               current += char;
//             }
//           }

//           values.push(current.trim());
//           return values;
//         };

//         const headers = parseLine(lines[0]).map((header) =>
//           header.trim().toLowerCase().replace(/[^a-z0-9]/g, ""),
//         );

//         const indexOf = (...aliases: string[]) =>
//           headers.findIndex((header) => aliases.includes(header));

//         const nameIndex = indexOf("name", "fullname", "contactname");
//         const phoneIndex = indexOf("phone", "mobile", "mobilenumber", "phonenumber");
//         const emailIndex = indexOf("email", "emailaddress");

//         if (nameIndex < 0 || phoneIndex < 0) {
//           setNotice("CSV must include Name and Phone columns.");
//           return;
//         }

//         const imported: Contact[] = [];
//         const existingPhones = new Set(
//           contacts.map((contact) => contact.phone.replace(/\D/g, "").slice(-10)),
//         );

//         for (const line of lines.slice(1)) {
//           const cells = parseLine(line);
//           const name = cells[nameIndex]?.trim();
//           const phone = cells[phoneIndex]?.trim();
//           const email = emailIndex >= 0 ? cells[emailIndex]?.trim() || "" : "";
//           const normalizedPhone = phone?.replace(/\D/g, "").slice(-10);

//           if (
//             !name ||
//             !phone ||
//             !/^\+?[0-9\s()-]{8,20}$/.test(phone) ||
//             !normalizedPhone ||
//             existingPhones.has(normalizedPhone)
//           ) {
//             continue;
//           }

//           existingPhones.add(normalizedPhone);

//           imported.push({
//             id: Date.now() + imported.length,
//             name,
//             phone,
//             email,
//             source: "CSV import",
//             segment: "Personal Loan",
//             status: "Pending",
//             consent: "Not recorded",
//             added: new Date().toLocaleDateString("en-GB", {
//               day: "2-digit",
//               month: "short",
//               year: "numeric",
//             }),
//           });
//         }

//         if (!imported.length) {
//           setNotice("No new valid contacts found. Check duplicates and phone numbers.");
//           return;
//         }

//         setContacts((current) => [...imported, ...current]);
//         setPage(1);
//         setSearch("");
//         setShowImport(false);
//         setNotice(
//           `${formatCount(imported.length)} contacts imported into this preview. Consent was not inferred from the uploaded file.`,
//         );
//       } catch {
//         setNotice("Unable to read this CSV. Please check its format.");
//       }
//     };

//     reader.onerror = () => setNotice("Unable to read the selected file.");
//     reader.readAsText(file);
//   }

//   function deleteSelected() {
//     if (!selected.length) return;
//     const confirmed = window.confirm(
//       `Remove ${selected.length} selected contact(s) from this preview?`,
//     );
//     if (!confirmed) return;

//     setContacts((current) =>
//       current.filter((contact) => !selected.includes(contact.id)),
//     );
//     setSelected([]);
//     setNotice("Selected contacts removed from this preview.");
//   }

//   function formatCount(value: number) {
//     return new Intl.NumberFormat("en-IN").format(value);
//   }

//   const selectClass =
//     "h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-8 text-[11px] font-medium text-slate-600 outline-none transition hover:border-slate-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

//   return (
//     <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
//       {notice && (
//         <div className="flex items-start justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-blue-800">
//           <p>{notice}</p>
//           <button
//             type="button"
//             onClick={() => setNotice("")}
//             aria-label="Dismiss notification"
//             className="shrink-0 text-blue-600 hover:text-blue-900"
//           >
//             <X size={16} />
//           </button>
//         </div>
//       )}

//       {/* Heading */}
//       <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
//         <div>
//           <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
//             <Users size={14} />
//             CRM / Contacts
//           </div>
//           <div className="flex flex-wrap items-center gap-3">
//             <h1 className="text-[30px] font-semibold tracking-[-0.05em] text-slate-950 sm:text-[34px]">
//               All contacts
//             </h1>
//             <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500">
//               {formatCount(contacts.length)} records in preview
//             </span>
//           </div>
//           <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-500">
//             Organise your contact database, manage segments, and track WhatsApp
//             marketing consent before launching campaigns.
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <button
//             type="button"
//             onClick={() => downloadCsv(contacts)}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50"
//           >
//             <Download size={15} />
//             Export CSV
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowImport(true)}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
//           >
//             <Upload size={15} />
//             Import contacts
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowAdd(true)}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-[11px] font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700"
//           >
//             <Plus size={15} />
//             Add contact
//           </button>
//         </div>
//       </div>

//       {/* Summary cards */}
//       <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-medium text-slate-500">
//               Total contacts
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//               <ContactRound size={18} />
//             </div>
//           </div>
//           <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
//             {formatCount(contacts.length)}
//           </p>
//           <p className="mt-2 text-[10px] text-slate-400">
//             Contact records in current preview
//           </p>
//         </div>

//         <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-medium text-slate-500">
//               Active contacts
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
//               <CheckCheck size={18} />
//             </div>
//           </div>
//           <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
//             {formatCount(activeCount)}
//           </p>
//           <p className="mt-2 text-[10px] text-slate-400">
//             Marked active in this preview
//           </p>
//         </div>

//         <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-medium text-slate-500">
//               WhatsApp opt-ins
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
//               <ShieldCheck size={18} />
//             </div>
//           </div>
//           <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
//             {formatCount(optedInCount)}
//           </p>
//           <p className="mt-2 text-[10px] text-slate-400">
//             Consent marked as opted in
//           </p>
//         </div>

//         <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-medium text-slate-500">
//               Consent to review
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
//               <CircleAlert size={18} />
//             </div>
//           </div>
//           <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
//             {formatCount(
//               contacts.filter((contact) => contact.consent === "Not recorded")
//                 .length,
//             )}
//           </p>
//           <p className="mt-2 text-[10px] text-slate-400">
//             Not recorded · do not assume consent
//           </p>
//         </div>
//       </section>

//       {/* Contact table */}
//       <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
//         <div className="border-b border-slate-100 p-4 sm:p-5">
//           <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
//             <div>
//               <h2 className="text-sm font-semibold text-slate-900">
//                 Contact directory
//               </h2>
//               <p className="mt-1 text-[10px] text-slate-400">
//                 Search, filter and select contacts for your workflow.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2 sm:flex-row">
//               <div className="relative min-w-0 sm:w-[270px]">
//                 <Search
//                   size={15}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <input
//                   value={search}
//                   onChange={(event) => {
//                     setSearch(event.target.value);
//                     setPage(1);
//                   }}
//                   placeholder="Search name, phone, email..."
//                   aria-label="Search contacts"
//                   className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 text-[11px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//                 />
//                 {search && (
//                   <button
//                     type="button"
//                     onClick={() => setSearch("")}
//                     aria-label="Clear search"
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
//                   >
//                     <X size={14} />
//                   </button>
//                 )}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowFilters((value) => !value)}
//                 className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-3 text-[11px] font-semibold transition ${
//                   showFilters
//                     ? "border-blue-200 bg-blue-50 text-blue-700"
//                     : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
//                 }`}
//               >
//                 <SlidersHorizontal size={14} />
//                 Filters
//                 <ChevronDown
//                   size={13}
//                   className={`transition ${showFilters ? "rotate-180" : ""}`}
//                 />
//               </button>
//             </div>
//           </div>

//           {showFilters && (
//             <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-3">
//               <div className="relative">
//                 <select
//                   value={statusFilter}
//                   onChange={(event) => {
//                     setStatusFilter(event.target.value);
//                     setPage(1);
//                   }}
//                   className={selectClass}
//                   aria-label="Filter by status"
//                 >
//                   <option>All statuses</option>
//                   <option>Active</option>
//                   <option>Pending</option>
//                   <option>Unsubscribed</option>
//                 </select>
//                 <ChevronDown
//                   size={12}
//                   className="pointer-events-none absolute right-2.5 top-3.5 text-slate-400"
//                 />
//               </div>

//               <div className="relative">
//                 <select
//                   value={segmentFilter}
//                   onChange={(event) => {
//                     setSegmentFilter(event.target.value);
//                     setPage(1);
//                   }}
//                   className={selectClass}
//                   aria-label="Filter by loan segment"
//                 >
//                   <option>All segments</option>
//                   {segments.map((segment) => (
//                     <option key={segment}>{segment}</option>
//                   ))}
//                 </select>
//                 <ChevronDown
//                   size={12}
//                   className="pointer-events-none absolute right-2.5 top-3.5 text-slate-400"
//                 />
//               </div>

//               <div className="relative">
//                 <select
//                   value={consentFilter}
//                   onChange={(event) => {
//                     setConsentFilter(event.target.value);
//                     setPage(1);
//                   }}
//                   className={selectClass}
//                   aria-label="Filter by WhatsApp consent"
//                 >
//                   <option>All consent</option>
//                   <option>Opted in</option>
//                   <option>Not recorded</option>
//                   <option>Opted out</option>
//                 </select>
//                 <ChevronDown
//                   size={12}
//                   className="pointer-events-none absolute right-2.5 top-3.5 text-slate-400"
//                 />
//               </div>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setStatusFilter("All statuses");
//                   setSegmentFilter("All segments");
//                   setConsentFilter("All consent");
//                   setSearch("");
//                   setPage(1);
//                 }}
//                 className="inline-flex h-10 items-center gap-1.5 px-3 text-[10px] font-semibold text-slate-500 hover:text-blue-700"
//               >
//                 <X size={13} />
//                 Clear filters
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Bulk actions */}
//         {selected.length > 0 && (
//           <div className="flex flex-col justify-between gap-3 border-b border-blue-100 bg-blue-50/70 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
//             <p className="text-[11px] font-semibold text-blue-900">
//               {selected.length} contact{selected.length !== 1 ? "s" : ""}{" "}
//               selected
//             </p>
//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={() => {
//                   const selectedContacts = contacts.filter((contact) =>
//                     selected.includes(contact.id),
//                   );
//                   downloadCsv(selectedContacts);
//                 }}
//                 className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 text-[10px] font-semibold text-blue-700 hover:bg-blue-50"
//               >
//                 <Download size={13} />
//                 Export selected
//               </button>
//               <button
//                 type="button"
//                 onClick={deleteSelected}
//                 className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 text-[10px] font-semibold text-rose-600 hover:bg-rose-50"
//               >
//                 <Trash2 size={13} />
//                 Remove from preview
//               </button>
//               <button
//                 type="button"
//                 onClick={() =>
//                   setNotice(
//                     "Campaign sending is not connected yet. Connect Meta Cloud API and enforce consent checks before enabling bulk messaging.",
//                   )
//                 }
//                 className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-[10px] font-semibold text-white hover:bg-blue-700"
//               >
//                 <MessageCircle size={13} />
//                 Prepare campaign
//               </button>
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[1020px] text-left">
//             <thead>
//               <tr className="border-b border-slate-100 bg-slate-50/70">
//                 <th className="w-12 px-5 py-3.5">
//                   <input
//                     type="checkbox"
//                     checked={pageContacts.length > 0 && selectedOnPage}
//                     onChange={togglePage}
//                     aria-label="Select all contacts on this page"
//                     className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
//                   />
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Contact
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Phone / Email
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Loan segment
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Status
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   WhatsApp consent
//                 </th>
//                 <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Date added
//                 </th>
//                 <th className="px-5 py-3.5 text-right text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
//                   Action
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100">
//               {pageContacts.map((contact, index) => (
//                 <tr
//                   key={contact.id}
//                   className={`transition hover:bg-slate-50/80 ${
//                     selected.includes(contact.id) ? "bg-blue-50/30" : ""
//                   }`}
//                 >
//                   <td className="px-5 py-4">
//                     <input
//                       type="checkbox"
//                       checked={selected.includes(contact.id)}
//                       onChange={() => toggleContact(contact.id)}
//                       aria-label={`Select ${contact.name}`}
//                       className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
//                     />
//                   </td>

//                   <td className="px-3 py-4">
//                     <div className="flex items-center gap-3">
//                       <Avatar
//                         name={contact.name}
//                         index={(currentPage - 1) * pageSize + index}
//                       />
//                       <div>
//                         <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800">
//                           {contact.name}
//                         </p>
//                         <p className="mt-1 whitespace-nowrap text-[10px] text-slate-400">
//                           {contact.source}
//                         </p>
//                       </div>
//                     </div>
//                   </td>

//                   <td className="px-3 py-4">
//                     <p className="whitespace-nowrap text-[11px] font-medium text-slate-700">
//                       {contact.phone}
//                     </p>
//                     <p className="mt-1 whitespace-nowrap text-[10px] text-slate-400">
//                       {contact.email || "No email provided"}
//                     </p>
//                   </td>

//                   <td className="px-3 py-4">
//                     <span className="inline-flex whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-medium text-slate-600">
//                       {contact.segment}
//                     </span>
//                   </td>

//                   <td className="px-3 py-4">
//                     <StatusPill status={contact.status} />
//                   </td>

//                   <td className="px-3 py-4">
//                     <ConsentPill consent={contact.consent} />
//                   </td>

//                   <td className="whitespace-nowrap px-3 py-4 text-[10px] text-slate-500">
//                     {contact.added}
//                   </td>

//                   <td className="px-5 py-4 text-right">
//                     <button
//                       type="button"
//                       onClick={() => setDetailContact(contact)}
//                       aria-label={`View ${contact.name}`}
//                       className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
//                     >
//                       <MoreHorizontal size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}

//               {pageContacts.length === 0 && (
//                 <tr>
//                   <td colSpan={8} className="px-5 py-16 text-center">
//                     <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//                       <Search size={20} />
//                     </div>
//                     <p className="mt-4 text-sm font-semibold text-slate-800">
//                       No contacts found
//                     </p>
//                     <p className="mt-1 text-xs text-slate-400">
//                       Try changing your search or filters.
//                     </p>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSearch("");
//                         setStatusFilter("All statuses");
//                         setSegmentFilter("All segments");
//                         setConsentFilter("All consent");
//                       }}
//                       className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-800"
//                     >
//                       Reset filters
//                     </button>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
//           <p className="text-[10px] text-slate-500">
//             Showing{" "}
//             <span className="font-semibold text-slate-800">
//               {filtered.length ? (currentPage - 1) * pageSize + 1 : 0}–
//               {Math.min(currentPage * pageSize, filtered.length)}
//             </span>{" "}
//             of{" "}
//             <span className="font-semibold text-slate-800">
//               {filtered.length}
//             </span>{" "}
//             contacts
//           </p>

//           <div className="flex items-center gap-1.5">
//             <button
//               type="button"
//               disabled={currentPage <= 1}
//               onClick={() => setPage((value) => Math.max(1, value - 1))}
//               className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               <ArrowLeft size={13} />
//               Previous
//             </button>

//             {Array.from({ length: totalPages }, (_, index) => index + 1).map(
//               (pageNumber) => (
//                 <button
//                   key={pageNumber}
//                   type="button"
//                   onClick={() => setPage(pageNumber)}
//                   aria-current={currentPage === pageNumber ? "page" : undefined}
//                   className={`h-9 min-w-9 rounded-lg px-2 text-[10px] font-semibold transition ${
//                     currentPage === pageNumber
//                       ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
//                       : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
//                   }`}
//                 >
//                   {pageNumber}
//                 </button>
//               ),
//             )}

//             <button
//               type="button"
//               disabled={currentPage >= totalPages}
//               onClick={() =>
//                 setPage((value) => Math.min(totalPages, value + 1))
//               }
//               className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               Next
//               <ArrowRight size={13} />
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Import modal */}
//       {showImport && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setShowImport(false);
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="import-title"
//             className="w-full max-w-[530px] overflow-hidden rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-slate-950/20"
//           >
//             <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
//               <div>
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                   <FileSpreadsheet size={19} />
//                 </div>
//                 <h2
//                   id="import-title"
//                   className="mt-4 text-lg font-semibold tracking-tight text-slate-950"
//                 >
//                   Import contacts
//                 </h2>
//                 <p className="mt-1 text-xs leading-5 text-slate-500">
//                   Upload a CSV file to add contacts to this local preview.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowImport(false)}
//                 aria-label="Close import dialog"
//                 className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="p-6">
//               <button
//                 type="button"
//                 onClick={() => {
//                   const csv =
//                     "Name,Phone,Email\nRahul Sharma,+919876543210,rahul@example.com\n";
//                   const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
//                   const url = URL.createObjectURL(blob);
//                   const link = document.createElement("a");
//                   link.href = url;
//                   link.download = "aarya-contacts-template.csv";
//                   link.click();
//                   URL.revokeObjectURL(url);
//                 }}
//                 className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold text-blue-600 hover:text-blue-800"
//               >
//                 <Download size={14} />
//                 Download sample CSV template
//               </button>

//               <button
//                 type="button"
//                 onClick={() => fileRef.current?.click()}
//                 className="flex w-full flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-5 py-9 text-center transition hover:border-blue-300 hover:bg-blue-50/40"
//               >
//                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
//                   <Upload size={21} />
//                 </div>
//                 <span className="mt-4 text-sm font-semibold text-slate-800">
//                   {fileName || "Choose a CSV file"}
//                 </span>
//                 <span className="mt-1.5 text-[11px] text-slate-400">
//                   Click to browse your device
//                 </span>
//                 <span className="mt-3 rounded-lg bg-white px-2.5 py-1 text-[9px] font-semibold text-slate-500 ring-1 ring-slate-200">
//                   CSV · Name and Phone required
//                 </span>
//               </button>

//               <input
//                 ref={fileRef}
//                 type="file"
//                 accept=".csv,text/csv"
//                 className="hidden"
//                 onChange={(event) => {
//                   handleFile(event.target.files?.[0]);
//                   event.target.value = "";
//                 }}
//               />

//               <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3">
//                 <ShieldCheck
//                   size={16}
//                   className="mt-0.5 shrink-0 text-amber-700"
//                 />
//                 <p className="text-[10px] leading-5 text-amber-900/80">
//                   Importing a phone number does not establish WhatsApp marketing
//                   consent. Consent must be recorded separately. Unsubscribed
//                   contacts must be excluded from campaigns.
//                 </p>
//               </div>

//               <div className="mt-5 flex justify-end gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setShowImport(false)}
//                   className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Add contact modal */}
//       {showAdd && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setShowAdd(false);
//           }}
//         >
//           <form
//             onSubmit={addContact}
//             className="w-full max-w-[520px] overflow-hidden rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-slate-950/20"
//           >
//             <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
//               <div>
//                 <h2 className="text-lg font-semibold tracking-tight text-slate-950">
//                   Add a contact
//                 </h2>
//                 <p className="mt-1 text-[11px] text-slate-500">
//                   Create a new contact in this preview.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowAdd(false)}
//                 aria-label="Close add contact dialog"
//                 className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="space-y-4 p-6">
//               <label className="block">
//                 <span className="mb-2 block text-[11px] font-semibold text-slate-700">
//                   Full name *
//                 </span>
//                 <input
//                   required
//                   value={newContact.name}
//                   onChange={(event) =>
//                     setNewContact((current) => ({
//                       ...current,
//                       name: event.target.value,
//                     }))
//                   }
//                   placeholder="Enter full name"
//                   className="h-11 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//                 />
//               </label>

//               <label className="block">
//                 <span className="mb-2 block text-[11px] font-semibold text-slate-700">
//                   Phone number *
//                 </span>
//                 <input
//                   required
//                   value={newContact.phone}
//                   onChange={(event) =>
//                     setNewContact((current) => ({
//                       ...current,
//                       phone: event.target.value,
//                     }))
//                   }
//                   placeholder="+91 98765 43210"
//                   className="h-11 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//                 />
//               </label>

//               <label className="block">
//                 <span className="mb-2 block text-[11px] font-semibold text-slate-700">
//                   Email address
//                 </span>
//                 <input
//                   type="email"
//                   value={newContact.email}
//                   onChange={(event) =>
//                     setNewContact((current) => ({
//                       ...current,
//                       email: event.target.value,
//                     }))
//                   }
//                   placeholder="name@example.com"
//                   className="h-11 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//                 />
//               </label>

//               <label className="block">
//                 <span className="mb-2 block text-[11px] font-semibold text-slate-700">
//                   Loan segment
//                 </span>
//                 <select
//                   value={newContact.segment}
//                   onChange={(event) =>
//                     setNewContact((current) => ({
//                       ...current,
//                       segment: event.target.value,
//                     }))
//                   }
//                   className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//                 >
//                   {segments.map((segment) => (
//                     <option key={segment}>{segment}</option>
//                   ))}
//                 </select>
//               </label>

//               <label className="block">
//                 <span className="mb-2 block text-[11px] font-semibold text-slate-700">
//                   WhatsApp marketing consent
//                 </span>
//                 <select
//                   value={newContact.consent}
//                   onChange={(event) =>
//                     setNewContact((current) => ({
//                       ...current,
//                       consent: event.target.value as ConsentStatus,
//                     }))
//                   }
//                   className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//                 >
//                   <option value="Not recorded">Not recorded</option>
//                   <option value="Opted in">Opted in — consent verified</option>
//                   <option value="Opted out">Opted out</option>
//                 </select>
//                 <span className="mt-2 block text-[10px] leading-5 text-slate-400">
//                   Only mark opted in when you have evidence of valid consent.
//                 </span>
//               </label>
//             </div>

//             <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50/50 px-6 py-4">
//               <button
//                 type="button"
//                 onClick={() => setShowAdd(false)}
//                 className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
//               >
//                 <Plus size={14} />
//                 Add contact
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Contact details modal */}
//       {detailContact && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setDetailContact(null);
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="contact-details-title"
//             className="w-full max-w-[450px] overflow-hidden rounded-[24px] bg-white shadow-2xl shadow-slate-950/20"
//           >
//             <div className="flex items-center justify-between border-b border-slate-100 p-5">
//               <h2
//                 id="contact-details-title"
//                 className="text-sm font-semibold text-slate-900"
//               >
//                 Contact details
//               </h2>
//               <button
//                 type="button"
//                 onClick={() => setDetailContact(null)}
//                 aria-label="Close contact details"
//                 className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
//               >
//                 <X size={17} />
//               </button>
//             </div>

//             <div className="p-6">
//               <div className="flex items-center gap-4">
//                 <Avatar name={detailContact.name} index={detailContact.id} />
//                 <div>
//                   <h3 className="text-base font-semibold text-slate-950">
//                     {detailContact.name}
//                   </h3>
//                   <p className="mt-1 text-[11px] text-slate-400">
//                     Added {detailContact.added}
//                   </p>
//                   <div className="mt-2">
//                     <StatusPill status={detailContact.status} />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6 space-y-4 rounded-xl border border-slate-100 p-4">
//                 <div className="flex gap-3">
//                   <MessageCircle
//                     size={15}
//                     className="mt-0.5 text-slate-400"
//                   />
//                   <div>
//                     <p className="text-[10px] text-slate-400">Phone number</p>
//                     <p className="mt-1 text-xs font-medium text-slate-800">
//                       {detailContact.phone}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex gap-3">
//                   <Mail size={15} className="mt-0.5 text-slate-400" />
//                   <div>
//                     <p className="text-[10px] text-slate-400">Email</p>
//                     <p className="mt-1 break-all text-xs font-medium text-slate-800">
//                       {detailContact.email || "Not provided"}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex gap-3">
//                   <Users size={15} className="mt-0.5 text-slate-400" />
//                   <div>
//                     <p className="text-[10px] text-slate-400">Loan segment</p>
//                     <p className="mt-1 text-xs font-medium text-slate-800">
//                       {detailContact.segment}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex gap-3">
//                   <ShieldCheck
//                     size={15}
//                     className="mt-0.5 text-slate-400"
//                   />
//                   <div>
//                     <p className="text-[10px] text-slate-400">
//                       WhatsApp marketing consent
//                     </p>
//                     <div className="mt-1">
//                       <ConsentPill consent={detailContact.consent} />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setDetailContact(null)}
//                 className="mt-5 h-10 w-full rounded-xl bg-[#0A1730] text-xs font-semibold text-white hover:bg-blue-950"
//               >
//                 Close details
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <p className="px-1 text-[10px] leading-5 text-slate-400">
//         Preview mode: contacts are stored in component state and will reset on
//         refresh. Import, export and editing are local UI operations only.
//         Connect a database and server-side validation before using real customer
//         records or campaign delivery.
//       </p>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCheck,
  ChevronDown,
  CircleAlert,
  Clock3,
  ContactRound,
  Download,
  FileSpreadsheet,
  LoaderCircle,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";

import { api } from "@/lib/api-client";

/* ------------------------------------------------------------------ */
/* Types and label <-> API value maps                                  */
/* ------------------------------------------------------------------ */

type ContactStatus = "Active" | "Inactive" | "Blocked";
type ConsentStatus = "Opted in" | "Not recorded" | "Opted out";

type Contact = {
  id: number;
  name: string;
  phone: string;
  email: string;
  consentSource: string;
  segment: string;
  status: ContactStatus;
  consent: ConsentStatus;
  added: string;
};

type ApiContact = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  loanSegment: string;
  status: "ACTIVE" | "INACTIVE" | "BLOCKED";
  whatsappConsent: "OPTED_IN" | "OPTED_OUT" | "UNKNOWN";
  consentSource: string | null;
  createdAt: string;
};

type ListResponse = {
  data: ApiContact[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type Stats = {
  total: number;
  active: number;
  optedIn: number;
  optedOut: number;
  unknown: number;
};

type ImportSummary = {
  totalRows: number;
  created: number;
  skipped: number;
  errors: { row: number; message: string }[];
  errorsTruncated: boolean;
};

type Filters = {
  search: string;
  status: string;
  segment: string;
  consent: string;
};

const SEGMENTS = [
  { label: "Personal Loan", value: "PERSONAL_LOAN" },
  { label: "Home Loan", value: "HOME_LOAN" },
  { label: "Business Loan", value: "BUSINESS_LOAN" },
  { label: "Loan Against Property", value: "LOAN_AGAINST_PROPERTY" },
  { label: "Car Loan", value: "CAR_LOAN" },
  { label: "Education Loan", value: "EDUCATION_LOAN" },
  { label: "Other", value: "OTHER" },
];

const segmentLabel = (value: string) =>
  SEGMENTS.find((s) => s.value === value)?.label ?? value;

const segmentValue = (label: string) =>
  SEGMENTS.find((s) => s.label === label)?.value ?? "";

const STATUS_FROM_API: Record<string, ContactStatus> = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  BLOCKED: "Blocked",
};

const STATUS_TO_API: Record<ContactStatus, string> = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Blocked: "BLOCKED",
};

const CONSENT_FROM_API: Record<string, ConsentStatus> = {
  OPTED_IN: "Opted in",
  UNKNOWN: "Not recorded",
  OPTED_OUT: "Opted out",
};

const CONSENT_TO_API: Record<ConsentStatus, string> = {
  "Opted in": "OPTED_IN",
  "Not recorded": "UNKNOWN",
  "Opted out": "OPTED_OUT",
};

const PAGE_SIZE = 10;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCount(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function toContact(c: ApiContact): Contact {
  return {
    id: c.id,
    name: c.name,
    phone: formatPhone(c.phone),
    email: c.email ?? "",
    consentSource: c.consentSource ?? "",
    segment: segmentLabel(c.loanSegment),
    status: STATUS_FROM_API[c.status] ?? "Active",
    consent: CONSENT_FROM_API[c.whatsappConsent] ?? "Not recorded",
    added: formatDate(c.createdAt),
  };
}

function buildQuery(filters: Filters, page: number, limit: number) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (filters.search) params.set("search", filters.search);

  const segment = segmentValue(filters.segment);
  if (segment) params.set("loanSegment", segment);

  if (filters.status !== "All statuses") {
    params.set("status", STATUS_TO_API[filters.status as ContactStatus]);
  }

  if (filters.consent !== "All consent") {
    params.set(
      "whatsappConsent",
      CONSENT_TO_API[filters.consent as ConsentStatus],
    );
  }

  return params.toString();
}

function pageWindow(current: number, total: number) {
  const size = 5;
  const end = Math.min(total, Math.max(1, current - 2) + size - 1);
  const start = Math.max(1, end - size + 1);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function downloadCsv(contacts: Contact[]) {
  const headers = [
    "Name",
    "Phone",
    "Email",
    "Segment",
    "Status",
    "WhatsApp Consent",
    "Consent Source",
    "Added",
  ];

  const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;

  const rows = contacts.map((contact) =>
    [
      contact.name,
      contact.phone,
      contact.email,
      contact.segment,
      contact.status,
      contact.consent,
      contact.consentSource,
      contact.added,
    ]
      .map(escape)
      .join(","),
  );

  const csv = [headers.map(escape).join(","), ...rows].join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "aarya-contacts.csv";
  link.click();
  URL.revokeObjectURL(url);
}

/* ------------------------------------------------------------------ */
/* Small components                                                    */
/* ------------------------------------------------------------------ */

function Avatar({ name, index }: { name: string; index: number }) {
  const colors = [
    "bg-blue-50 text-blue-700",
    "bg-violet-50 text-violet-700",
    "bg-orange-50 text-orange-700",
    "bg-emerald-50 text-emerald-700",
    "bg-rose-50 text-rose-700",
    "bg-cyan-50 text-cyan-700",
  ];

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] text-[11px] font-bold ${
        colors[index % colors.length]
      }`}
    >
      {initials(name)}
    </div>
  );
}

function StatusPill({ status }: { status: ContactStatus }) {
  const styles: Record<ContactStatus, string> = {
    Active: "bg-emerald-50 text-emerald-700",
    Inactive: "bg-slate-100 text-slate-500",
    Blocked: "bg-rose-50 text-rose-600",
  };

  const dots: Record<ContactStatus, string> = {
    Active: "bg-emerald-500",
    Inactive: "bg-slate-400",
    Blocked: "bg-rose-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  );
}

function ConsentPill({ consent }: { consent: ConsentStatus }) {
  if (consent === "Opted in") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-emerald-700">
        <ShieldCheck size={14} />
        Opted in
      </span>
    );
  }

  if (consent === "Opted out") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-rose-600">
        <CircleAlert size={14} />
        Opted out
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-amber-700">
      <Clock3 size={13} />
      Not recorded
    </span>
  );
}

function ModalError({ message }: { message: string }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-[11px] leading-5 text-red-700"
    >
      {message}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function AllContactsPage() {
  // Data from the server
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    active: 0,
    optedIn: 0,
    optedOut: 0,
    unknown: 0,
  });
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  // Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [segmentFilter, setSegmentFilter] = useState("All segments");
  const [consentFilter, setConsentFilter] = useState("All consent");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  // Selection (keeps the contact objects so selection survives page changes)
  const [selected, setSelected] = useState<Record<number, Contact>>({});

  // UI state
  const [notice, setNotice] = useState<{
    type: "info" | "error";
    text: string;
  } | null>(null);
  const [modalError, setModalError] = useState("");
  const [busy, setBusy] = useState(false);
  const [exporting, setExporting] = useState(false);

  // Import modal
  const [showImport, setShowImport] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importSegment, setImportSegment] = useState("Personal Loan");
  const [importConsent, setImportConsent] = useState(false);
  const [importConsentSource, setImportConsentSource] = useState("");
  const [importResult, setImportResult] = useState<ImportSummary | null>(null);
  const [fileName, setFileName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // Add modal
  const [showAdd, setShowAdd] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    phone: "",
    email: "",
    segment: "Personal Loan",
    consent: "Not recorded" as "Not recorded" | "Opted in",
    consentSource: "",
  });

  // Bulk consent modal
  const [showConsent, setShowConsent] = useState(false);
  const [consentSourceText, setConsentSourceText] = useState("");

  // Details modal
  const [detailContact, setDetailContact] = useState<Contact | null>(null);
  const [detailStatus, setDetailStatus] = useState<ContactStatus>("Active");
  const [detailConsent, setDetailConsent] =
    useState<ConsentStatus>("Not recorded");
  const [detailConsentSource, setDetailConsentSource] = useState("");

  const requestId = useRef(0);

  const reload = () => setReloadKey((key) => key + 1);

  function showError(error: unknown) {
    setNotice({
      type: "error",
      text: error instanceof Error ? error.message : "Something went wrong.",
    });
  }

  /* ---------------------------- data loading ---------------------------- */

  // Wait a moment after typing before searching the server.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);

  // Contact list
  useEffect(() => {
    const id = ++requestId.current;

    async function load() {
      setLoading(true);

      try {
        const query = buildQuery(
          {
            search: debouncedSearch,
            status: statusFilter,
            segment: segmentFilter,
            consent: consentFilter,
          },
          page,
          PAGE_SIZE,
        );

        const res = await api<ListResponse>(`/api/contacts?${query}`);

        if (id !== requestId.current) return; // a newer request replaced this one

        if (res.data.length === 0 && page > 1) {
          setPage(Math.max(1, res.pagination.totalPages));
          return;
        }

        setContacts(res.data.map(toContact));
        setTotal(res.pagination.total);
        setTotalPages(Math.max(1, res.pagination.totalPages));
      } catch (error) {
        if (id === requestId.current) showError(error);
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    }

    load();
  }, [
    page,
    debouncedSearch,
    statusFilter,
    segmentFilter,
    consentFilter,
    reloadKey,
  ]);

  // Summary cards
  useEffect(() => {
    api<Stats>("/api/contacts/stats")
      .then(setStats)
      .catch(() => {});
  }, [reloadKey]);

  /* ------------------------------ selection ----------------------------- */

  const selectedList = Object.values(selected);
  const selectedIds = selectedList.map((contact) => contact.id);
  const selectedOnPage =
    contacts.length > 0 && contacts.every((contact) => selected[contact.id]);

  function toggleContact(contact: Contact) {
    setSelected((current) => {
      const next = { ...current };
      if (next[contact.id]) delete next[contact.id];
      else next[contact.id] = contact;
      return next;
    });
  }

  function togglePage() {
    setSelected((current) => {
      const next = { ...current };
      if (selectedOnPage) {
        contacts.forEach((contact) => delete next[contact.id]);
      } else {
        contacts.forEach((contact) => (next[contact.id] = contact));
      }
      return next;
    });
  }

  /* ------------------------------- actions ------------------------------ */

  async function addContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setModalError("");

    const phone = newContact.phone.trim();

    if (!/^\+?[0-9\s()-]{8,20}$/.test(phone)) {
      setModalError("Please enter a valid phone number.");
      return;
    }

    if (newContact.consent === "Opted in" && !newContact.consentSource.trim()) {
      setModalError("Enter where the consent was obtained (consent source).");
      return;
    }

    setBusy(true);

    try {
      await api("/api/contacts", {
        method: "POST",
        json: {
          name: newContact.name.trim(),
          phone,
          email: newContact.email.trim(),
          loanSegment: segmentValue(newContact.segment),
          whatsappConsent:
            newContact.consent === "Opted in" ? "OPTED_IN" : "UNKNOWN",
          consentSource: newContact.consentSource.trim(),
        },
      });

      setShowAdd(false);
      setNewContact({
        name: "",
        phone: "",
        email: "",
        segment: "Personal Loan",
        consent: "Not recorded",
        consentSource: "",
      });
      setSearch("");
      setDebouncedSearch("");
      setStatusFilter("All statuses");
      setSegmentFilter("All segments");
      setConsentFilter("All consent");
      setPage(1);
      reload();
      setNotice({ type: "info", text: "Contact added." });
    } catch (error) {
      setModalError(
        error instanceof Error ? error.message : "Could not add contact.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleFile(file?: File) {
    if (!file) return;
    setModalError("");

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setModalError("Please choose a .csv file.");
      return;
    }

    if (importConsent && !importConsentSource.trim()) {
      setModalError(
        "Enter the consent source before importing contacts as opted in.",
      );
      return;
    }

    setFileName(file.name);
    setImporting(true);
    setImportResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("defaultSegment", segmentValue(importSegment));

      if (importConsent) {
        formData.append("markOptedIn", "true");
        formData.append("consentSource", importConsentSource.trim());
      }

      const res = await api<{ summary: ImportSummary }>(
        "/api/contacts/import",
        { method: "POST", body: formData },
      );

      setImportResult(res.summary);
      setPage(1);
      reload();
    } catch (error) {
      setModalError(
        error instanceof Error ? error.message : "Could not import this file.",
      );
    } finally {
      setImporting(false);
    }
  }

  function closeImport() {
    setShowImport(false);
    setImportResult(null);
    setFileName("");
    setModalError("");
    setImportConsent(false);
    setImportConsentSource("");
  }

  async function exportFiltered() {
    setExporting(true);

    try {
      const filters: Filters = {
        search: debouncedSearch,
        status: statusFilter,
        segment: segmentFilter,
        consent: consentFilter,
      };

      const all: Contact[] = [];
      let current = 1;
      let pages = 1;

      do {
        const res = await api<ListResponse>(
          `/api/contacts?${buildQuery(filters, current, 100)}`,
        );
        all.push(...res.data.map(toContact));
        pages = res.pagination.totalPages;
        current += 1;
      } while (current <= pages && current <= 100);

      if (all.length === 0) {
        setNotice({ type: "info", text: "There are no contacts to export." });
      } else {
        downloadCsv(all);
      }
    } catch (error) {
      showError(error);
    } finally {
      setExporting(false);
    }
  }

  async function deactivateSelected() {
    if (!selectedIds.length) return;

    const confirmed = window.confirm(
      `Deactivate ${selectedIds.length} selected contact(s)? They will not receive any campaigns.`,
    );
    if (!confirmed) return;

    setBusy(true);

    const results = await Promise.allSettled(
      selectedIds.map((id) => api(`/api/contacts/${id}`, { method: "DELETE" })),
    );

    const failed = results.filter((r) => r.status === "rejected").length;

    setSelected({});
    reload();
    setBusy(false);

    setNotice(
      failed
        ? {
            type: "error",
            text: `${selectedIds.length - failed} deactivated, ${failed} failed.`,
          }
        : {
            type: "info",
            text: `${selectedIds.length} contact(s) deactivated.`,
          },
    );
  }

  async function submitBulkConsent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setModalError("");

    const source = consentSourceText.trim();

    if (!source) {
      setModalError("Enter where the consent was obtained (consent source).");
      return;
    }

    setBusy(true);

    try {
      const res = await api<{ updated: number }>("/api/contacts/bulk-consent", {
        method: "POST",
        json: { ids: selectedIds, consentSource: source },
      });

      const skippedCount = selectedIds.length - res.updated;

      setShowConsent(false);
      setConsentSourceText("");
      setSelected({});
      reload();
      setNotice({
        type: "info",
        text:
          `${res.updated} contact(s) marked as opted in.` +
          (skippedCount > 0
            ? ` ${skippedCount} were left unchanged (already opted in or out, or not active).`
            : ""),
      });
    } catch (error) {
      setModalError(
        error instanceof Error ? error.message : "Could not record consent.",
      );
    } finally {
      setBusy(false);
    }
  }

  function openDetail(contact: Contact) {
    setDetailContact(contact);
    setDetailStatus(contact.status);
    setDetailConsent(contact.consent);
    setDetailConsentSource("");
    setModalError("");
  }

  async function saveDetail() {
    if (!detailContact) return;
    setModalError("");

    const statusChanged = detailStatus !== detailContact.status;
    const consentChanged = detailConsent !== detailContact.consent;

    if (!statusChanged && !consentChanged) {
      setDetailContact(null);
      return;
    }

    if (
      consentChanged &&
      detailConsent === "Opted in" &&
      !detailConsentSource.trim()
    ) {
      setModalError("Enter where the consent was obtained (consent source).");
      return;
    }

    setBusy(true);

    try {
      if (statusChanged) {
        await api(`/api/contacts/${detailContact.id}`, {
          method: "PATCH",
          json: { status: STATUS_TO_API[detailStatus] },
        });
      }

      if (consentChanged) {
        await api(`/api/contacts/${detailContact.id}/consent`, {
          method: "PATCH",
          json: {
            whatsappConsent: CONSENT_TO_API[detailConsent],
            consentSource: detailConsentSource.trim(),
          },
        });
      }

      setDetailContact(null);
      reload();
      setNotice({ type: "info", text: "Contact updated." });
    } catch (error) {
      setModalError(
        error instanceof Error ? error.message : "Could not update contact.",
      );
    } finally {
      setBusy(false);
    }
  }

  function clearFilters() {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("All statuses");
    setSegmentFilter("All segments");
    setConsentFilter("All consent");
    setPage(1);
  }

  const selectClass =
    "h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-8 text-[11px] font-medium text-slate-600 outline-none transition hover:border-slate-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  const inputClass =
    "h-11 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  /* -------------------------------- render ------------------------------ */

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      {notice && (
        <div
          className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            notice.type === "error"
              ? "border-red-100 bg-red-50 text-red-800"
              : "border-blue-100 bg-blue-50 text-blue-800"
          }`}
        >
          <p>{notice.text}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="shrink-0 opacity-70 hover:opacity-100"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Heading */}
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            <Users size={14} />
            CRM / Contacts
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[30px] font-semibold tracking-[-0.05em] text-slate-950 sm:text-[34px]">
              All contacts
            </h1>
            <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500">
              {formatCount(stats.total)} records
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-500">
            Organise your contact database, manage segments, and track WhatsApp
            marketing consent before launching campaigns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportFiltered}
            disabled={exporting}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            {exporting ? (
              <LoaderCircle size={15} className="animate-spin" />
            ) : (
              <Download size={15} />
            )}
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => {
              setModalError("");
              setShowImport(true);
            }}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
          >
            <Upload size={15} />
            Import contacts
          </button>
          <button
            type="button"
            onClick={() => {
              setModalError("");
              setShowAdd(true);
            }}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-[11px] font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700"
          >
            <Plus size={15} />
            Add contact
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Total contacts
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ContactRound size={18} />
            </div>
          </div>
          <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
            {formatCount(stats.total)}
          </p>
          <p className="mt-2 text-[10px] text-slate-400">All contact records</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Active contacts
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCheck size={18} />
            </div>
          </div>
          <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
            {formatCount(stats.active)}
          </p>
          <p className="mt-2 text-[10px] text-slate-400">Marked active</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              WhatsApp opt-ins
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <ShieldCheck size={18} />
            </div>
          </div>
          <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
            {formatCount(stats.optedIn)}
          </p>
          <p className="mt-2 text-[10px] text-slate-400">
            Consent marked as opted in
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Consent to review
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <CircleAlert size={18} />
            </div>
          </div>
          <p className="mt-4 text-[29px] font-semibold tracking-[-0.05em] text-slate-950">
            {formatCount(stats.unknown)}
          </p>
          <p className="mt-2 text-[10px] text-slate-400">
            Not recorded · do not assume consent
          </p>
        </div>
      </section>

      {/* Contact table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Contact directory
              </h2>
              <p className="mt-1 text-[10px] text-slate-400">
                Search, filter and select contacts for your workflow.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative min-w-0 sm:w-[270px]">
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
                  placeholder="Search name, phone, email..."
                  aria-label="Search contacts"
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 text-[11px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setPage(1);
                    }}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X size={14} />
                  </button>
                )}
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
                <SlidersHorizontal size={14} />
                Filters
                <ChevronDown
                  size={13}
                  className={`transition ${showFilters ? "rotate-180" : ""}`}
                />
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-3">
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(event.target.value);
                    setPage(1);
                  }}
                  className={selectClass}
                  aria-label="Filter by status"
                >
                  <option>All statuses</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Blocked</option>
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-2.5 top-3.5 text-slate-400"
                />
              </div>

              <div className="relative">
                <select
                  value={segmentFilter}
                  onChange={(event) => {
                    setSegmentFilter(event.target.value);
                    setPage(1);
                  }}
                  className={selectClass}
                  aria-label="Filter by loan segment"
                >
                  <option>All segments</option>
                  {SEGMENTS.map((segment) => (
                    <option key={segment.value}>{segment.label}</option>
                  ))}
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-2.5 top-3.5 text-slate-400"
                />
              </div>

              <div className="relative">
                <select
                  value={consentFilter}
                  onChange={(event) => {
                    setConsentFilter(event.target.value);
                    setPage(1);
                  }}
                  className={selectClass}
                  aria-label="Filter by WhatsApp consent"
                >
                  <option>All consent</option>
                  <option>Opted in</option>
                  <option>Not recorded</option>
                  <option>Opted out</option>
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-2.5 top-3.5 text-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex h-10 items-center gap-1.5 px-3 text-[10px] font-semibold text-slate-500 hover:text-blue-700"
              >
                <X size={13} />
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Bulk actions */}
        {selectedIds.length > 0 && (
          <div className="flex flex-col justify-between gap-3 border-b border-blue-100 bg-blue-50/70 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
            <p className="text-[11px] font-semibold text-blue-900">
              {selectedIds.length} contact{selectedIds.length !== 1 ? "s" : ""}{" "}
              selected
              <button
                type="button"
                onClick={() => setSelected({})}
                className="ml-3 font-medium text-blue-600 underline hover:text-blue-800"
              >
                Clear selection
              </button>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => downloadCsv(selectedList)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 text-[10px] font-semibold text-blue-700 hover:bg-blue-50"
              >
                <Download size={13} />
                Export selected
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalError("");
                  setShowConsent(true);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-[10px] font-semibold text-white hover:bg-blue-700"
              >
                <ShieldCheck size={13} />
                Record opt-in consent
              </button>
              <button
                type="button"
                onClick={deactivateSelected}
                disabled={busy}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 text-[10px] font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60"
              >
                <Trash2 size={13} />
                Deactivate
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1020px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="w-12 px-5 py-3.5">
                  <input
                    type="checkbox"
                    checked={selectedOnPage}
                    onChange={togglePage}
                    aria-label="Select all contacts on this page"
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
                  />
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Contact
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Phone / Email
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Loan segment
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Status
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  WhatsApp consent
                </th>
                <th className="px-3 py-3.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Date added
                </th>
                <th className="px-5 py-3.5 text-right text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Action
                </th>
              </tr>
            </thead>

            <tbody
              className={`divide-y divide-slate-100 transition-opacity ${
                loading && contacts.length > 0 ? "opacity-50" : ""
              }`}
            >
              {contacts.map((contact) => (
                <tr
                  key={contact.id}
                  className={`transition hover:bg-slate-50/80 ${
                    selected[contact.id] ? "bg-blue-50/30" : ""
                  }`}
                >
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={!!selected[contact.id]}
                      onChange={() => toggleContact(contact)}
                      aria-label={`Select ${contact.name}`}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
                    />
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={contact.name} index={contact.id} />
                      <div>
                        <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800">
                          {contact.name}
                        </p>
                        <p className="mt-1 max-w-[190px] truncate text-[10px] text-slate-400">
                          {contact.consentSource || "No consent source"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4">
                    <p className="whitespace-nowrap text-[11px] font-medium text-slate-700">
                      {contact.phone}
                    </p>
                    <p className="mt-1 whitespace-nowrap text-[10px] text-slate-400">
                      {contact.email || "No email provided"}
                    </p>
                  </td>

                  <td className="px-3 py-4">
                    <span className="inline-flex whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-medium text-slate-600">
                      {contact.segment}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <StatusPill status={contact.status} />
                  </td>

                  <td className="px-3 py-4">
                    <ConsentPill consent={contact.consent} />
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-[10px] text-slate-500">
                    {contact.added}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => openDetail(contact)}
                      aria-label={`View ${contact.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {loading && contacts.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <LoaderCircle
                      size={22}
                      className="mx-auto animate-spin text-blue-500"
                    />
                    <p className="mt-3 text-xs text-slate-400">
                      Loading contacts...
                    </p>
                  </td>
                </tr>
              )}

              {!loading && contacts.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <Search size={20} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-slate-800">
                      No contacts found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filters, or add a contact.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <p className="text-[10px] text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {total ? (page - 1) * PAGE_SIZE + 1 : 0}–
              {Math.min(page * PAGE_SIZE, total)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-800">
              {formatCount(total)}
            </span>{" "}
            contacts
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

      {/* Import modal */}
      {showImport && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !importing)
              closeImport();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="import-title"
            className="max-h-[92vh] w-full max-w-[530px] overflow-y-auto rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-slate-950/20"
          >
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FileSpreadsheet size={19} />
                </div>
                <h2
                  id="import-title"
                  className="mt-4 text-lg font-semibold tracking-tight text-slate-950"
                >
                  Import contacts
                </h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Upload a CSV file. Duplicate phone numbers are skipped.
                </p>
              </div>
              <button
                type="button"
                onClick={closeImport}
                disabled={importing}
                aria-label="Close import dialog"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            {importResult ? (
              <div className="space-y-4 p-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-[10px] font-semibold text-emerald-700">
                      Imported
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-emerald-900">
                      {formatCount(importResult.created)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50 p-4">
                    <p className="text-[10px] font-semibold text-amber-700">
                      Skipped
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-amber-900">
                      {formatCount(importResult.skipped)}
                    </p>
                  </div>
                </div>

                {importResult.errors.length > 0 && (
                  <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-100 p-3">
                    <p className="mb-2 text-[10px] font-semibold text-slate-600">
                      Skipped rows
                      {importResult.errorsTruncated ? " (first 100)" : ""}
                    </p>
                    <ul className="space-y-1.5">
                      {importResult.errors.map((item, index) => (
                        <li
                          key={`${item.row}-${index}`}
                          className="text-[11px] leading-5 text-slate-500"
                        >
                          <span className="font-semibold text-slate-700">
                            Row {item.row}:
                          </span>{" "}
                          {item.message}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  type="button"
                  onClick={closeImport}
                  className="h-10 w-full rounded-xl bg-blue-600 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-4 p-6">
                <button
                  type="button"
                  onClick={() => {
                    const csv =
                      "Name,Phone,Email,LoanSegment\nRahul Sharma,+919876543210,rahul@example.com,Personal Loan\n";
                    const blob = new Blob([csv], {
                      type: "text/csv;charset=utf-8;",
                    });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = "aarya-contacts-template.csv";
                    link.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold text-blue-600 hover:text-blue-800"
                >
                  <Download size={14} />
                  Download sample CSV template
                </button>

                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                    Loan segment for rows without a LoanSegment value
                  </span>
                  <select
                    value={importSegment}
                    onChange={(event) => setImportSegment(event.target.value)}
                    className={`${inputClass} bg-white`}
                  >
                    {SEGMENTS.map((segment) => (
                      <option key={segment.value}>{segment.label}</option>
                    ))}
                  </select>
                </label>

                <div className="rounded-xl border border-slate-200 p-3">
                  <label className="flex cursor-pointer items-start gap-2.5 text-[11px] text-slate-700">
                    <input
                      type="checkbox"
                      checked={importConsent}
                      onChange={(event) =>
                        setImportConsent(event.target.checked)
                      }
                      className="mt-0.5 h-4 w-4 accent-blue-600"
                    />
                    <span>
                      These contacts have given WhatsApp marketing consent
                      <span className="mt-0.5 block text-[10px] text-slate-400">
                        Leave unchecked if you are not sure. Contacts without
                        recorded consent are skipped by campaigns.
                      </span>
                    </span>
                  </label>

                  {importConsent && (
                    <input
                      value={importConsentSource}
                      onChange={(event) =>
                        setImportConsentSource(event.target.value)
                      }
                      placeholder="Consent source, e.g. Website lead form, Nov 2026"
                      maxLength={255}
                      className={`${inputClass} mt-3`}
                    />
                  )}
                </div>

                <button
                  type="button"
                  disabled={importing}
                  onClick={() => fileRef.current?.click()}
                  className="flex w-full flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-5 py-8 text-center transition hover:border-blue-300 hover:bg-blue-50/40 disabled:opacity-60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                    {importing ? (
                      <LoaderCircle size={21} className="animate-spin" />
                    ) : (
                      <Upload size={21} />
                    )}
                  </div>
                  <span className="mt-4 text-sm font-semibold text-slate-800">
                    {importing
                      ? "Importing..."
                      : fileName || "Choose a CSV file to import"}
                  </span>
                  <span className="mt-1.5 text-[11px] text-slate-400">
                    The import starts as soon as you pick the file
                  </span>
                  <span className="mt-3 rounded-lg bg-white px-2.5 py-1 text-[9px] font-semibold text-slate-500 ring-1 ring-slate-200">
                    CSV · Name and Phone required · max 10,000 rows
                  </span>
                </button>

                <input
                  ref={fileRef}
                  type="file"
                  accept=".csv,text/csv"
                  className="hidden"
                  onChange={(event) => {
                    handleFile(event.target.files?.[0]);
                    event.target.value = "";
                  }}
                />

                <ModalError message={modalError} />

                <div className="flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3">
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />
                  <p className="text-[10px] leading-5 text-amber-900/80">
                    Importing a phone number does not establish WhatsApp
                    marketing consent. Only mark contacts as opted in when you
                    hold evidence of consent.
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={closeImport}
                    disabled={importing}
                    className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add contact modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy)
              setShowAdd(false);
          }}
        >
          <form
            onSubmit={addContact}
            className="max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-slate-950/20"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                  Add a contact
                </h2>
                <p className="mt-1 text-[11px] text-slate-500">
                  Create a new contact in your database.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                aria-label="Close add contact dialog"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                  Full name *
                </span>
                <input
                  required
                  maxLength={150}
                  value={newContact.name}
                  onChange={(event) =>
                    setNewContact((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Enter full name"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                  Phone number *
                </span>
                <input
                  required
                  value={newContact.phone}
                  onChange={(event) =>
                    setNewContact((current) => ({
                      ...current,
                      phone: event.target.value,
                    }))
                  }
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                  Email address
                </span>
                <input
                  type="email"
                  value={newContact.email}
                  onChange={(event) =>
                    setNewContact((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  placeholder="name@example.com"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                  Loan segment
                </span>
                <select
                  value={newContact.segment}
                  onChange={(event) =>
                    setNewContact((current) => ({
                      ...current,
                      segment: event.target.value,
                    }))
                  }
                  className={`${inputClass} bg-white`}
                >
                  {SEGMENTS.map((segment) => (
                    <option key={segment.value}>{segment.label}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                  WhatsApp marketing consent
                </span>
                <select
                  value={newContact.consent}
                  onChange={(event) =>
                    setNewContact((current) => ({
                      ...current,
                      consent: event.target.value as
                        | "Not recorded"
                        | "Opted in",
                    }))
                  }
                  className={`${inputClass} bg-white`}
                >
                  <option value="Not recorded">Not recorded</option>
                  <option value="Opted in">Opted in — consent verified</option>
                </select>
                <span className="mt-2 block text-[10px] leading-5 text-slate-400">
                  Only mark opted in when you have evidence of valid consent.
                </span>
              </label>

              {newContact.consent === "Opted in" && (
                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                    Consent source *
                  </span>
                  <input
                    value={newContact.consentSource}
                    onChange={(event) =>
                      setNewContact((current) => ({
                        ...current,
                        consentSource: event.target.value,
                      }))
                    }
                    maxLength={255}
                    placeholder="e.g. Website enquiry form"
                    className={inputClass}
                  />
                </label>
              )}

              <ModalError message={modalError} />
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50/50 px-6 py-4">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {busy ? (
                  <LoaderCircle size={14} className="animate-spin" />
                ) : (
                  <Plus size={14} />
                )}
                Add contact
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Bulk consent modal */}
      {showConsent && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy)
              setShowConsent(false);
          }}
        >
          <form
            onSubmit={submitBulkConsent}
            className="w-full max-w-[460px] overflow-hidden rounded-[24px] bg-white shadow-2xl shadow-slate-950/20"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                  Record opt-in consent
                </h2>
                <p className="mt-1 text-[11px] text-slate-500">
                  For {selectedIds.length} selected contact
                  {selectedIds.length !== 1 ? "s" : ""}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowConsent(false)}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold text-slate-700">
                  Consent source *
                </span>
                <input
                  value={consentSourceText}
                  onChange={(event) => setConsentSourceText(event.target.value)}
                  maxLength={255}
                  placeholder="e.g. Loan enquiry form, Nov 2026"
                  className={inputClass}
                />
              </label>

              <div className="flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <p className="text-[10px] leading-5 text-amber-900/80">
                  Only continue if these people agreed to receive WhatsApp
                  marketing messages. Contacts who opted out are never changed
                  by this action.
                </p>
              </div>

              <ModalError message={modalError} />
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50/50 px-6 py-4">
              <button
                type="button"
                onClick={() => setShowConsent(false)}
                className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {busy && <LoaderCircle size={14} className="animate-spin" />}
                Mark as opted in
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Contact details modal */}
      {detailContact && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy)
              setDetailContact(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-details-title"
            className="max-h-[92vh] w-full max-w-[450px] overflow-y-auto rounded-[24px] bg-white shadow-2xl shadow-slate-950/20"
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <h2
                id="contact-details-title"
                className="text-sm font-semibold text-slate-900"
              >
                Contact details
              </h2>
              <button
                type="button"
                onClick={() => setDetailContact(null)}
                aria-label="Close contact details"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={17} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4">
                <Avatar name={detailContact.name} index={detailContact.id} />
                <div>
                  <h3 className="text-base font-semibold text-slate-950">
                    {detailContact.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Added {detailContact.added}
                  </p>
                  <div className="mt-2">
                    <StatusPill status={detailContact.status} />
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4 rounded-xl border border-slate-100 p-4">
                <div className="flex gap-3">
                  <MessageCircle size={15} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400">Phone number</p>
                    <p className="mt-1 text-xs font-medium text-slate-800">
                      {detailContact.phone}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail size={15} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400">Email</p>
                    <p className="mt-1 break-all text-xs font-medium text-slate-800">
                      {detailContact.email || "Not provided"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Users size={15} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400">Loan segment</p>
                    <p className="mt-1 text-xs font-medium text-slate-800">
                      {detailContact.segment}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <ShieldCheck size={15} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400">
                      WhatsApp marketing consent
                    </p>
                    <div className="mt-1">
                      <ConsentPill consent={detailContact.consent} />
                    </div>
                    {detailContact.consentSource && (
                      <p className="mt-1 text-[10px] text-slate-400">
                        Source: {detailContact.consentSource}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3 rounded-xl bg-slate-50 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Manage contact
                </p>

                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold text-slate-600">
                    Status
                  </span>
                  <select
                    value={detailStatus}
                    onChange={(event) =>
                      setDetailStatus(event.target.value as ContactStatus)
                    }
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Blocked</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold text-slate-600">
                    WhatsApp consent
                  </span>
                  <select
                    value={detailConsent}
                    onChange={(event) =>
                      setDetailConsent(event.target.value as ConsentStatus)
                    }
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  >
                    <option>Not recorded</option>
                    <option>Opted in</option>
                    <option>Opted out</option>
                  </select>
                </label>

                {detailConsent === "Opted in" &&
                  detailContact.consent !== "Opted in" && (
                    <input
                      value={detailConsentSource}
                      onChange={(event) =>
                        setDetailConsentSource(event.target.value)
                      }
                      maxLength={255}
                      placeholder="Consent source (required)"
                      className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    />
                  )}

                <ModalError message={modalError} />
              </div>

              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => setDetailContact(null)}
                  className="h-10 flex-1 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={saveDetail}
                  disabled={busy}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0A1730] text-xs font-semibold text-white hover:bg-blue-950 disabled:opacity-60"
                >
                  {busy && <LoaderCircle size={14} className="animate-spin" />}
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <p className="px-1 text-[10px] leading-5 text-slate-400">
        Contacts are stored in your database. Importing a phone number does not
        establish WhatsApp marketing consent. Only active contacts with recorded
        opt-in consent receive campaigns.
      </p>
    </div>
  );
}
