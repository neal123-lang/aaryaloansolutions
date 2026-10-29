
"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  ChevronDown,
  CircleAlert,
  Clock3,
  ContactRound,
  Download,
  FileSpreadsheet,
  Filter,
  Import,
  ListFilter,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Upload,
  UserRound,
  Users,
  X,
} from "lucide-react";

type ContactStatus = "Active" | "Pending" | "Unsubscribed";
type ConsentStatus = "Opted in" | "Not recorded" | "Opted out";

type Contact = {
  id: number;
  name: string;
  phone: string;
  email: string;
  source: string;
  segment: string;
  status: ContactStatus;
  consent: ConsentStatus;
  added: string;
};

const initialContacts: Contact[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    email: "rahul.sharma@example.com",
    source: "Website enquiry",
    segment: "Personal Loan",
    status: "Active",
    consent: "Opted in",
    added: "28 Oct 2026",
  },
  {
    id: 2,
    name: "Priya Mehta",
    phone: "+91 98201 12345",
    email: "priya.mehta@example.com",
    source: "CSV import",
    segment: "Home Loan",
    status: "Active",
    consent: "Opted in",
    added: "27 Oct 2026",
  },
  {
    id: 3,
    name: "Amit Verma",
    phone: "+91 98190 56789",
    email: "amit.verma@example.com",
    source: "Referral",
    segment: "Business Loan",
    status: "Pending",
    consent: "Not recorded",
    added: "26 Oct 2026",
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    phone: "+91 98920 67890",
    email: "sneha.kapoor@example.com",
    source: "Website enquiry",
    segment: "Home Loan",
    status: "Active",
    consent: "Opted in",
    added: "25 Oct 2026",
  },
  {
    id: 5,
    name: "Vikram Patel",
    phone: "+91 97690 23456",
    email: "vikram.patel@example.com",
    source: "CSV import",
    segment: "Loan Against Property",
    status: "Unsubscribed",
    consent: "Opted out",
    added: "24 Oct 2026",
  },
  {
    id: 6,
    name: "Ananya Das",
    phone: "+91 98300 11223",
    email: "ananya.das@example.com",
    source: "Referral",
    segment: "Personal Loan",
    status: "Active",
    consent: "Opted in",
    added: "23 Oct 2026",
  },
  {
    id: 7,
    name: "Karan Malhotra",
    phone: "+91 98111 22334",
    email: "karan.m@example.com",
    source: "Website enquiry",
    segment: "Business Loan",
    status: "Pending",
    consent: "Not recorded",
    added: "22 Oct 2026",
  },
  {
    id: 8,
    name: "Pooja Nair",
    phone: "+91 98470 45678",
    email: "pooja.nair@example.com",
    source: "CSV import",
    segment: "Education Loan",
    status: "Active",
    consent: "Opted in",
    added: "21 Oct 2026",
  },
  {
    id: 9,
    name: "Sourav Banerjee",
    phone: "+91 98310 77889",
    email: "sourav.b@example.com",
    source: "Referral",
    segment: "Car Loan",
    status: "Active",
    consent: "Opted in",
    added: "20 Oct 2026",
  },
  {
    id: 10,
    name: "Neha Gupta",
    phone: "+91 98710 33445",
    email: "neha.g@example.com",
    source: "Website enquiry",
    segment: "Personal Loan",
    status: "Unsubscribed",
    consent: "Opted out",
    added: "19 Oct 2026",
  },
  {
    id: 11,
    name: "Arjun Roy",
    phone: "+91 98360 56781",
    email: "arjun.roy@example.com",
    source: "CSV import",
    segment: "Home Loan",
    status: "Active",
    consent: "Opted in",
    added: "18 Oct 2026",
  },
  {
    id: 12,
    name: "Meera Iyer",
    phone: "+91 98450 66778",
    email: "meera.iyer@example.com",
    source: "Referral",
    segment: "Business Loan",
    status: "Active",
    consent: "Opted in",
    added: "17 Oct 2026",
  },
];

const segments = [
  "Personal Loan",
  "Home Loan",
  "Business Loan",
  "Loan Against Property",
  "Car Loan",
  "Education Loan",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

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
    Pending: "bg-amber-50 text-amber-700",
    Unsubscribed: "bg-slate-100 text-slate-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${styles[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Active"
            ? "bg-emerald-500"
            : status === "Pending"
              ? "bg-amber-500"
              : "bg-slate-400"
        }`}
      />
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

function downloadCsv(contacts: Contact[]) {
  const headers = [
    "Name",
    "Phone",
    "Email",
    "Source",
    "Segment",
    "Status",
    "WhatsApp Consent",
    "Added",
  ];

  const escape = (value: string) =>
    `"${value.replace(/"/g, '""')}"`;

  const rows = contacts.map((contact) =>
    [
      contact.name,
      contact.phone,
      contact.email,
      contact.source,
      contact.segment,
      contact.status,
      contact.consent,
      contact.added,
    ]
      .map(escape)
      .join(","),
  );

  const csv = [headers.map(escape).join(","), ...rows].join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "aarya-contacts.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function AllContactsPage() {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [segmentFilter, setSegmentFilter] = useState("All segments");
  const [consentFilter, setConsentFilter] = useState("All consent");
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [showImport, setShowImport] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [notice, setNotice] = useState("");
  const [fileName, setFileName] = useState("");
  const [newContact, setNewContact] = useState({
    name: "",
    phone: "",
    email: "",
    segment: "Personal Loan",
    consent: "Not recorded" as ConsentStatus,
  });
  const [detailContact, setDetailContact] = useState<Contact | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const pageSize = 8;

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return contacts.filter((contact) => {
      const matchesSearch =
        !term ||
        [
          contact.name,
          contact.phone,
          contact.email,
          contact.segment,
          contact.source,
        ].some((value) => value.toLowerCase().includes(term));

      const matchesStatus =
        statusFilter === "All statuses" ||
        contact.status === statusFilter;

      const matchesSegment =
        segmentFilter === "All segments" ||
        contact.segment === segmentFilter;

      const matchesConsent =
        consentFilter === "All consent" ||
        contact.consent === consentFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesSegment &&
        matchesConsent
      );
    });
  }, [contacts, search, statusFilter, segmentFilter, consentFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageContacts = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const selectedOnPage = pageContacts.every((contact) =>
    selected.includes(contact.id),
  );

  const optedInCount = contacts.filter(
    (contact) => contact.consent === "Opted in",
  ).length;

  const activeCount = contacts.filter(
    (contact) => contact.status === "Active",
  ).length;

  function toggleContact(id: number) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function togglePage() {
    if (selectedOnPage) {
      setSelected((current) =>
        current.filter(
          (id) => !pageContacts.some((contact) => contact.id === id),
        ),
      );
    } else {
      setSelected((current) =>
        Array.from(
          new Set([...current, ...pageContacts.map((contact) => contact.id)]),
        ),
      );
    }
  }

  function addContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const phone = newContact.phone.trim();
    if (!/^\+?[0-9\s()-]{8,20}$/.test(phone)) {
      setNotice("Please enter a valid phone number.");
      return;
    }

    const contact: Contact = {
      id: Math.max(0, ...contacts.map((item) => item.id)) + 1,
      name: newContact.name.trim(),
      phone,
      email: newContact.email.trim(),
      source: "Manual entry",
      segment: newContact.segment,
      status: "Active",
      consent: newContact.consent,
      added: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    setContacts((current) => [contact, ...current]);
    setSearch("");
    setStatusFilter("All statuses");
    setSegmentFilter("All segments");
    setConsentFilter("All consent");
    setPage(1);
    setShowAdd(false);
    setNewContact({
      name: "",
      phone: "",
      email: "",
      segment: "Personal Loan",
      consent: "Not recorded",
    });
    setNotice("Contact added to this preview.");
  }

  function handleFile(file?: File) {
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!["csv"].includes(extension || "")) {
      setNotice(
        "This frontend preview imports CSV only. XLSX support needs a spreadsheet parser and backend import endpoint.",
      );
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const text = String(reader.result || "");
        const lines = text.split(/\r?\n/).filter((line) => line.trim());

        if (lines.length < 2) {
          setNotice("The CSV file has no contact rows.");
          return;
        }

        const parseLine = (line: string) => {
          const values: string[] = [];
          let current = "";
          let inQuotes = false;

          for (let i = 0; i < line.length; i++) {
            const char = line[i];

            if (char === '"' && line[i + 1] === '"' && inQuotes) {
              current += '"';
              i++;
            } else if (char === '"') {
              inQuotes = !inQuotes;
            } else if (char === "," && !inQuotes) {
              values.push(current.trim());
              current = "";
            } else {
              current += char;
            }
          }

          values.push(current.trim());
          return values;
        };

        const headers = parseLine(lines[0]).map((header) =>
          header.trim().toLowerCase().replace(/[^a-z0-9]/g, ""),
        );

        const indexOf = (...aliases: string[]) =>
          headers.findIndex((header) => aliases.includes(header));

        const nameIndex = indexOf("name", "fullname", "contactname");
        const phoneIndex = indexOf("phone", "mobile", "mobilenumber", "phonenumber");
        const emailIndex = indexOf("email", "emailaddress");

        if (nameIndex < 0 || phoneIndex < 0) {
          setNotice("CSV must include Name and Phone columns.");
          return;
        }

        const imported: Contact[] = [];
        const existingPhones = new Set(
          contacts.map((contact) => contact.phone.replace(/\D/g, "").slice(-10)),
        );

        for (const line of lines.slice(1)) {
          const cells = parseLine(line);
          const name = cells[nameIndex]?.trim();
          const phone = cells[phoneIndex]?.trim();
          const email = emailIndex >= 0 ? cells[emailIndex]?.trim() || "" : "";
          const normalizedPhone = phone?.replace(/\D/g, "").slice(-10);

          if (
            !name ||
            !phone ||
            !/^\+?[0-9\s()-]{8,20}$/.test(phone) ||
            !normalizedPhone ||
            existingPhones.has(normalizedPhone)
          ) {
            continue;
          }

          existingPhones.add(normalizedPhone);

          imported.push({
            id: Date.now() + imported.length,
            name,
            phone,
            email,
            source: "CSV import",
            segment: "Personal Loan",
            status: "Pending",
            consent: "Not recorded",
            added: new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
          });
        }

        if (!imported.length) {
          setNotice("No new valid contacts found. Check duplicates and phone numbers.");
          return;
        }

        setContacts((current) => [...imported, ...current]);
        setPage(1);
        setSearch("");
        setShowImport(false);
        setNotice(
          `${formatCount(imported.length)} contacts imported into this preview. Consent was not inferred from the uploaded file.`,
        );
      } catch {
        setNotice("Unable to read this CSV. Please check its format.");
      }
    };

    reader.onerror = () => setNotice("Unable to read the selected file.");
    reader.readAsText(file);
  }

  function deleteSelected() {
    if (!selected.length) return;
    const confirmed = window.confirm(
      `Remove ${selected.length} selected contact(s) from this preview?`,
    );
    if (!confirmed) return;

    setContacts((current) =>
      current.filter((contact) => !selected.includes(contact.id)),
    );
    setSelected([]);
    setNotice("Selected contacts removed from this preview.");
  }

  function formatCount(value: number) {
    return new Intl.NumberFormat("en-IN").format(value);
  }

  const selectClass =
    "h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-8 text-[11px] font-medium text-slate-600 outline-none transition hover:border-slate-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      {notice && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-blue-800">
          <p>{notice}</p>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
            className="shrink-0 text-blue-600 hover:text-blue-900"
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
              {formatCount(contacts.length)} records in preview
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
            onClick={() => downloadCsv(contacts)}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Download size={15} />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowImport(true)}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
          >
            <Upload size={15} />
            Import contacts
          </button>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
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
            {formatCount(contacts.length)}
          </p>
          <p className="mt-2 text-[10px] text-slate-400">
            Contact records in current preview
          </p>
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
            {formatCount(activeCount)}
          </p>
          <p className="mt-2 text-[10px] text-slate-400">
            Marked active in this preview
          </p>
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
            {formatCount(optedInCount)}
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
            {formatCount(
              contacts.filter((contact) => contact.consent === "Not recorded")
                .length,
            )}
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
                    onClick={() => setSearch("")}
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
                  <option>Pending</option>
                  <option>Unsubscribed</option>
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
                  {segments.map((segment) => (
                    <option key={segment}>{segment}</option>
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
                onClick={() => {
                  setStatusFilter("All statuses");
                  setSegmentFilter("All segments");
                  setConsentFilter("All consent");
                  setSearch("");
                  setPage(1);
                }}
                className="inline-flex h-10 items-center gap-1.5 px-3 text-[10px] font-semibold text-slate-500 hover:text-blue-700"
              >
                <X size={13} />
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Bulk actions */}
        {selected.length > 0 && (
          <div className="flex flex-col justify-between gap-3 border-b border-blue-100 bg-blue-50/70 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
            <p className="text-[11px] font-semibold text-blue-900">
              {selected.length} contact{selected.length !== 1 ? "s" : ""}{" "}
              selected
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const selectedContacts = contacts.filter((contact) =>
                    selected.includes(contact.id),
                  );
                  downloadCsv(selectedContacts);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 text-[10px] font-semibold text-blue-700 hover:bg-blue-50"
              >
                <Download size={13} />
                Export selected
              </button>
              <button
                type="button"
                onClick={deleteSelected}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 text-[10px] font-semibold text-rose-600 hover:bg-rose-50"
              >
                <Trash2 size={13} />
                Remove from preview
              </button>
              <button
                type="button"
                onClick={() =>
                  setNotice(
                    "Campaign sending is not connected yet. Connect Meta Cloud API and enforce consent checks before enabling bulk messaging.",
                  )
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-[10px] font-semibold text-white hover:bg-blue-700"
              >
                <MessageCircle size={13} />
                Prepare campaign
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
                    checked={pageContacts.length > 0 && selectedOnPage}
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

            <tbody className="divide-y divide-slate-100">
              {pageContacts.map((contact, index) => (
                <tr
                  key={contact.id}
                  className={`transition hover:bg-slate-50/80 ${
                    selected.includes(contact.id) ? "bg-blue-50/30" : ""
                  }`}
                >
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(contact.id)}
                      onChange={() => toggleContact(contact.id)}
                      aria-label={`Select ${contact.name}`}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
                    />
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={contact.name}
                        index={(currentPage - 1) * pageSize + index}
                      />
                      <div>
                        <p className="whitespace-nowrap text-[11px] font-semibold text-slate-800">
                          {contact.name}
                        </p>
                        <p className="mt-1 whitespace-nowrap text-[10px] text-slate-400">
                          {contact.source}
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
                      onClick={() => setDetailContact(contact)}
                      aria-label={`View ${contact.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {pageContacts.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <Search size={20} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-slate-800">
                      No contacts found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setStatusFilter("All statuses");
                        setSegmentFilter("All segments");
                        setConsentFilter("All consent");
                      }}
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
              {filtered.length ? (currentPage - 1) * pageSize + 1 : 0}–
              {Math.min(currentPage * pageSize, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-800">
              {filtered.length}
            </span>{" "}
            contacts
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[10px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={13} />
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  className={`h-9 min-w-9 rounded-lg px-2 text-[10px] font-semibold transition ${
                    currentPage === pageNumber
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
              disabled={currentPage >= totalPages}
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
            if (event.target === event.currentTarget) setShowImport(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="import-title"
            className="w-full max-w-[530px] overflow-hidden rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-slate-950/20"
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
                  Upload a CSV file to add contacts to this local preview.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowImport(false)}
                aria-label="Close import dialog"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <button
                type="button"
                onClick={() => {
                  const csv =
                    "Name,Phone,Email\nRahul Sharma,+919876543210,rahul@example.com\n";
                  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement("a");
                  link.href = url;
                  link.download = "aarya-contacts-template.csv";
                  link.click();
                  URL.revokeObjectURL(url);
                }}
                className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold text-blue-600 hover:text-blue-800"
              >
                <Download size={14} />
                Download sample CSV template
              </button>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex w-full flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-5 py-9 text-center transition hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                  <Upload size={21} />
                </div>
                <span className="mt-4 text-sm font-semibold text-slate-800">
                  {fileName || "Choose a CSV file"}
                </span>
                <span className="mt-1.5 text-[11px] text-slate-400">
                  Click to browse your device
                </span>
                <span className="mt-3 rounded-lg bg-white px-2.5 py-1 text-[9px] font-semibold text-slate-500 ring-1 ring-slate-200">
                  CSV · Name and Phone required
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

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <p className="text-[10px] leading-5 text-amber-900/80">
                  Importing a phone number does not establish WhatsApp marketing
                  consent. Consent must be recorded separately. Unsubscribed
                  contacts must be excluded from campaigns.
                </p>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowImport(false)}
                  className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add contact modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowAdd(false);
          }}
        >
          <form
            onSubmit={addContact}
            className="w-full max-w-[520px] overflow-hidden rounded-[24px] border border-white/60 bg-white shadow-2xl shadow-slate-950/20"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                  Add a contact
                </h2>
                <p className="mt-1 text-[11px] text-slate-500">
                  Create a new contact in this preview.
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
                  value={newContact.name}
                  onChange={(event) =>
                    setNewContact((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Enter full name"
                  className="h-11 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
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
                  className="h-11 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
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
                  className="h-11 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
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
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                >
                  {segments.map((segment) => (
                    <option key={segment}>{segment}</option>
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
                      consent: event.target.value as ConsentStatus,
                    }))
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Not recorded">Not recorded</option>
                  <option value="Opted in">Opted in — consent verified</option>
                  <option value="Opted out">Opted out</option>
                </select>
                <span className="mt-2 block text-[10px] leading-5 text-slate-400">
                  Only mark opted in when you have evidence of valid consent.
                </span>
              </label>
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
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <Plus size={14} />
                Add contact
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
            if (event.target === event.currentTarget) setDetailContact(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-details-title"
            className="w-full max-w-[450px] overflow-hidden rounded-[24px] bg-white shadow-2xl shadow-slate-950/20"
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
                  <MessageCircle
                    size={15}
                    className="mt-0.5 text-slate-400"
                  />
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
                  <ShieldCheck
                    size={15}
                    className="mt-0.5 text-slate-400"
                  />
                  <div>
                    <p className="text-[10px] text-slate-400">
                      WhatsApp marketing consent
                    </p>
                    <div className="mt-1">
                      <ConsentPill consent={detailContact.consent} />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDetailContact(null)}
                className="mt-5 h-10 w-full rounded-xl bg-[#0A1730] text-xs font-semibold text-white hover:bg-blue-950"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="px-1 text-[10px] leading-5 text-slate-400">
        Preview mode: contacts are stored in component state and will reset on
        refresh. Import, export and editing are local UI operations only.
        Connect a database and server-side validation before using real customer
        records or campaign delivery.
      </p>
    </div>
  );
}
