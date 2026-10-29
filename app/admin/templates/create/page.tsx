
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  Code2,
  FileText,
  Globe2,
  Info,
  Link2,
  MessageCircle,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  Type,
  X,
  Eye,
  AlertTriangle,
  MousePointerClick,
} from "lucide-react";

type Category = "MARKETING" | "UTILITY" | "AUTHENTICATION";
type Language = "English" | "Hindi" | "Bengali";
type ButtonType = "QUICK_REPLY" | "URL" | "PHONE_NUMBER";

type TemplateButton = {
  id: string;
  type: ButtonType;
  text: string;
  value: string;
};

type Variable = {
  id: number;
  sample: string;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const labelClass = "text-sm font-semibold text-slate-700";

const categories: {
  id: Category;
  title: string;
  description: string;
  icon: typeof MessageCircle;
}[] = [
  {
    id: "MARKETING",
    title: "Marketing",
    description: "Offers, promotions and product awareness",
    icon: Sparkles,
  },
  {
    id: "UTILITY",
    title: "Utility",
    description: "Updates related to an existing customer request",
    icon: FileText,
  },
  {
    id: "AUTHENTICATION",
    title: "Authentication",
    description: "One-time passwords and verification",
    icon: ShieldCheck,
  },
];

const languages: Language[] = ["English", "Hindi", "Bengali"];

function FieldLabel({
  children,
  optional = false,
}: {
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <span className={labelClass}>{children}</span>
      {optional && (
        <span className="text-xs font-medium text-slate-400">Optional</span>
      )}
    </div>
  );
}

function Step({
  number,
  title,
  active,
  complete,
}: {
  number: string;
  title: string;
  active?: boolean;
  complete?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold ${
          complete
            ? "bg-emerald-500 text-white"
            : active
              ? "bg-blue-600 text-white"
              : "bg-slate-100 text-slate-400"
        }`}
      >
        {complete ? <Check size={15} /> : number}
      </div>
      <span
        className={`text-xs font-semibold sm:text-sm ${
          active || complete ? "text-slate-800" : "text-slate-400"
        }`}
      >
        {title}
      </span>
    </div>
  );
}

export default function CreateTemplatePage() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("MARKETING");
  const [language, setLanguage] = useState<Language>("English");
  const [headerEnabled, setHeaderEnabled] = useState(true);
  const [header, setHeader] = useState("Explore your financing options");
  const [body, setBody] = useState(
    "Hello {{1}}, explore available loan options with Aarya Loans Solution. Eligibility, interest rates and approval depend on your profile and lender policies. Learn more at {{2}}."
  );
  const [footerEnabled, setFooterEnabled] = useState(true);
  const [footer, setFooter] = useState("Reply STOP to opt out.");
  const [buttonsEnabled, setButtonsEnabled] = useState(true);
  const [buttons, setButtons] = useState<TemplateButton[]>([
    {
      id: "1",
      type: "URL",
      text: "Explore options",
      value: "https://www.aaryaloans.com",
    },
    {
      id: "2",
      type: "QUICK_REPLY",
      text: "Talk to our team",
      value: "",
    },
  ]);
  const [samples, setSamples] = useState<Variable[]>([
    { id: 1, sample: "Rahul" },
    { id: 2, sample: "https://www.aaryaloans.com" },
  ]);
  const [showSamples, setShowSamples] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [consent, setConsent] = useState(false);

  const variables = useMemo(() => {
    const matches = [...body.matchAll(/\{\{(\d+)\}\}/g)].map((match) =>
      Number(match[1])
    );
    return [...new Set(matches)].sort((a, b) => a - b);
  }, [body]);

  const missingVariables = variables.filter(
    (variable) => !samples.find((item) => item.id === variable)?.sample.trim()
  );

  const templateNameValid =
    /^[a-z][a-z0-9_]{2,511}$/.test(name.trim());
  const bodyValid = body.trim().length > 0;
  const variablesValid =
    variables.length === 0 ||
    (variables.every((value, index) => value === index + 1) &&
      missingVariables.length === 0);
  const buttonCount = buttonsEnabled ? buttons.length : 0;
  const buttonsValid =
    !buttonsEnabled ||
    (buttons.length <= 3 &&
      buttons.every(
        (button) =>
          button.text.trim().length > 0 &&
          (button.type === "QUICK_REPLY" ||
            (button.type === "URL" &&
              /^https?:\/\/\S+$/i.test(button.value.trim())) ||
            (button.type === "PHONE_NUMBER" &&
              button.value.trim().length >= 7))
      ));

  const canReview =
    templateNameValid &&
    bodyValid &&
    variablesValid &&
    buttonsValid &&
    consent;

  function setSampleValue(id: number, sample: string) {
    setSamples((current) => {
      const found = current.some((item) => item.id === id);
      if (found) {
        return current.map((item) =>
          item.id === id ? { ...item, sample } : item
        );
      }
      return [...current, { id, sample }];
    });
  }

  function updateBody(text: string) {
    setBody(text);
    const detected = [...text.matchAll(/\{\{(\d+)\}\}/g)].map((match) =>
      Number(match[1])
    );
    const unique = [...new Set(detected)];
    setSamples((current) => {
      const next = [...current];
      unique.forEach((id) => {
        if (!next.some((item) => item.id === id)) {
          next.push({
            id,
            sample: id === 1 ? "Rahul" : `Sample value ${id}`,
          });
        }
      });
      return next;
    });
  }

  function insertVariable() {
    const next = variables.length
      ? Math.max(...variables) + 1
      : 1;
    updateBody(`${body}${body.endsWith(" ") || !body ? "" : " "}{{${next}}}`);
    setSampleValue(next, next === 1 ? "Rahul" : `Sample value ${next}`);
    setShowSamples(true);
  }

  function addButton() {
    if (buttons.length >= 3) return;

    setButtons((current) => [
      ...current,
      {
        id: `${Date.now()}`,
        type: "QUICK_REPLY",
        text: "",
        value: "",
      },
    ]);
  }

  function updateButton(
    id: string,
    field: keyof TemplateButton,
    value: string
  ) {
    setButtons((current) =>
      current.map((button) =>
        button.id === id ? { ...button, [field]: value } : button
      )
    );
  }

  function validate() {
    setError("");

    if (!templateNameValid) {
      setError(
        "Template name must be lowercase and use only letters, numbers and underscores. Use at least 3 characters."
      );
      return false;
    }

    if (!bodyValid) {
      setError("Add a message body before continuing.");
      return false;
    }

    if (!variablesValid) {
      setError(
        "Use sequential variables starting with {{1}} and provide sample values for each variable."
      );
      setShowSamples(true);
      return false;
    }

    if (!buttonsValid) {
      setError(
        "Check your buttons. URL buttons need a valid URL, phone buttons need a phone number, and every button needs a label."
      );
      return false;
    }

    if (!consent) {
      setError(
        "Confirm that the template follows WhatsApp policies and applicable customer communication requirements."
      );
      return false;
    }

    return true;
  }

  function handleSaveDraft() {
    if (!name.trim()) {
      setError("Enter a template name before saving the draft.");
      return;
    }

    // Demo only: connect to your database to persist drafts.
    setError("");
    setNotice("Draft prepared in this demo. It has not been saved to a database.");
  }

  function handleReview() {
    if (validate()) setShowReview(true);
  }

  async function handleSubmit() {
    if (!validate()) {
      setShowReview(false);
      return;
    }

    setSaving(true);
    setError("");

    try {
      // TODO: Send to your authenticated server route.
      // The backend should validate fields and submit the template to Meta.
      // Never expose Meta access tokens in client-side code.
      const payload = {
        name: name.trim(),
        category,
        language,
        components: {
          header: headerEnabled ? header.trim() : null,
          body: body.trim(),
          footer: footerEnabled ? footer.trim() : null,
          buttons: buttonsEnabled ? buttons : [],
        },
        variables: samples.filter((item) => variables.includes(item.id)),
        status: "Pending submission",
      };

      console.info("Template submission preview:", payload);
      setShowReview(false);
      setShowSaved(true);
    } catch {
      setError("Unable to prepare the template. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function renderPreviewText(text: string) {
    const parts = text.split(/(\{\{\d+\}\})/g);

    return parts.map((part, index) => {
      const match = part.match(/^\{\{(\d+)\}\}$/);
      if (!match) return <span key={index}>{part}</span>;

      const variable = Number(match[1]);
      const sample = samples.find((item) => item.id === variable)?.sample;

      return (
        <span
          key={index}
          className="rounded bg-emerald-100 px-1 font-medium text-emerald-800"
        >
          {sample || `Variable ${variable}`}
        </span>
      );
    });
  }

  if (showSaved) {
    return (
      <div className="min-h-screen bg-[#f6f8fc] px-4 py-8 sm:px-6">
        <div className="mx-auto flex min-h-[75vh] max-w-xl items-center">
          <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={32} />
            </div>
            <h1 className="mt-6 text-2xl font-bold text-slate-950">
              Template configuration prepared
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Your template has been validated locally. It has not been saved
              to your database or submitted to Meta for approval.
            </p>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Template name
              </p>
              <p className="mt-1 font-bold text-slate-900">{name}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
                  {category}
                </span>
                <span className="rounded-lg bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {language}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                Status: Not submitted to Meta
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admin/templates"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                Back to templates <ArrowRight size={16} />
              </Link>
              <button
                onClick={() => setShowSaved(false)}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue editing
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-slate-900">
      <div className="mx-auto max-w-[1600px] py-6 lg:py-8">
        {/* Header */}
        <Link
          href="/admin/templates"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to templates
        </Link>

        <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Sparkles size={13} />
              Template studio
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Create message template
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              Design a reusable WhatsApp message, personalise it with
              variables, and prepare it for Meta approval.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Unsaved changes
            </span>
            <button
              onClick={handleSaveDraft}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Save draft
            </button>
          </div>
        </div>

        {/* Progress strip */}
        <div className="mb-7 flex flex-wrap items-center gap-x-7 gap-y-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <Step number="01" title="Template details" active />
          <div className="hidden h-px min-w-5 flex-1 bg-slate-200 sm:block" />
          <Step number="02" title="Message content" />
          <div className="hidden h-px min-w-5 flex-1 bg-slate-200 sm:block" />
          <Step number="03" title="Review & submit" />
        </div>

        {notice && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
            <Info size={17} className="mt-0.5 shrink-0" />
            <span>{notice}</span>
            <button
              onClick={() => setNotice("")}
              className="ml-auto"
              aria-label="Dismiss notice"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            <AlertTriangle size={17} className="mt-0.5 shrink-0" />
            <span>{error}</span>
            <button
              onClick={() => setError("")}
              className="ml-auto"
              aria-label="Dismiss error"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_410px]">
          {/* Left: editor */}
          <div className="space-y-6">
            {/* Template details */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FileText size={19} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-950">
                    Template details
                  </h2>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    Set the template identity, category and language.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <FieldLabel>
                    Template name <span className="text-rose-500">*</span>
                  </FieldLabel>
                  <div className="relative">
                    <Code2
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      value={name}
                      onChange={(e) =>
                        setName(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9_]/g, "_")
                        )
                      }
                      placeholder="personal_loan_introduction"
                      maxLength={512}
                      className={`${inputClass} pl-10 font-mono`}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
                    <span className="text-slate-400">
                      Lowercase letters, numbers and underscores only.
                    </span>
                    {name && (
                      <span
                        className={
                          templateNameValid
                            ? "font-medium text-emerald-600"
                            : "font-medium text-rose-600"
                        }
                      >
                        {templateNameValid ? "Valid format" : "Check format"}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <FieldLabel>Language</FieldLabel>
                  <div className="relative">
                    <Globe2
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as Language)}
                      className={`${inputClass} appearance-none pl-10 pr-10`}
                    >
                      {languages.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <FieldLabel>Business account</FieldLabel>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                      <BadgeCheck size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        Aarya Loans Solution
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Meta account not connected here
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <FieldLabel>Template category</FieldLabel>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {categories.map((item) => {
                    const Icon = item.icon;
                    const active = category === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCategory(item.id)}
                        className={`relative rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-blue-300 bg-blue-50/60 ring-2 ring-blue-500/10"
                            : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                              active
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            <Icon size={19} />
                          </div>
                          {active && (
                            <CheckCircle2 size={18} className="text-blue-600" />
                          )}
                        </div>
                        <p className="mt-4 text-sm font-bold text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-400">
                  Meta may classify a submitted template differently based on
                  its content and intended use.
                </p>
              </div>
            </section>

            {/* Message builder */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <MessageSquareText size={19} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-950">
                      Message content
                    </h2>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      Compose the message and preview its variables.
                    </p>
                  </div>
                </div>
                <span className="hidden rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-500 sm:inline-flex">
                  BODY EDITOR
                </span>
              </div>

              {/* Header toggle */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <Type size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Header
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Add a short heading above your message.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={headerEnabled}
                  onClick={() => setHeaderEnabled((current) => !current)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    headerEnabled ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                      headerEnabled ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              {headerEnabled && (
                <div className="py-5">
                  <FieldLabel>Header text</FieldLabel>
                  <input
                    value={header}
                    onChange={(e) => setHeader(e.target.value)}
                    maxLength={60}
                    placeholder="Enter a short heading"
                    className={inputClass}
                  />
                  <p className="mt-2 text-right text-xs text-slate-400">
                    {header.length}/60
                  </p>
                </div>
              )}

              {/* Body */}
              <div className="border-t border-slate-100 py-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <FieldLabel>
                    Message body <span className="text-rose-500">*</span>
                  </FieldLabel>
                  <span className="text-xs text-slate-400">
                    {body.length} characters
                  </span>
                </div>

                <textarea
                  value={body}
                  onChange={(e) => updateBody(e.target.value)}
                  rows={7}
                  maxLength={1024}
                  placeholder="Write the message you want your customers to receive..."
                  className={`${inputClass} resize-y leading-7`}
                />

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={insertVariable}
                    className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                  >
                    <Plus size={14} />
                    Insert variable
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSamples((current) => !current)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    <Code2 size={14} />
                    {showSamples ? "Hide variables" : "Manage sample values"}
                  </button>
                </div>

                {showSamples && (
                  <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
                    <div className="mb-4">
                      <h3 className="text-sm font-bold text-slate-900">
                        Example values
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Supply examples so the message can be reviewed with
                        realistic values. Variables must be sequential.
                      </p>
                    </div>

                    {variables.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        Add a variable to your message to configure examples.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {variables.map((variable) => (
                          <div
                            key={variable}
                            className="grid grid-cols-1 gap-2 sm:grid-cols-[100px_minmax(0,1fr)] sm:items-center"
                          >
                            <label className="font-mono text-xs font-bold text-blue-700">
                              {"{{" + variable + "}}"}
                            </label>
                            <input
                              value={
                                samples.find((item) => item.id === variable)
                                  ?.sample ?? ""
                              }
                              onChange={(e) =>
                                setSampleValue(variable, e.target.value)
                              }
                              placeholder={`Example for variable ${variable}`}
                              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-500">
                  <Info size={15} className="mt-0.5 shrink-0 text-blue-500" />
                  Use clear, accurate language. For loan communications, avoid
                  guaranteed-approval claims or misleading interest-rate
                  promises.
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-slate-100 py-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <FileText size={17} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Footer
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Add a short closing line.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={footerEnabled}
                    onClick={() => setFooterEnabled((current) => !current)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                      footerEnabled ? "bg-blue-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                        footerEnabled ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
                {footerEnabled && (
                  <div className="mt-4">
                    <input
                      value={footer}
                      onChange={(e) => setFooter(e.target.value)}
                      maxLength={60}
                      placeholder="Enter footer text"
                      className={inputClass}
                    />
                    <p className="mt-2 text-right text-xs text-slate-400">
                      {footer.length}/60
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Buttons */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MousePointerClick size={19} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-950">
                      Interactive buttons
                    </h2>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      Give customers a quick way to respond or open a link.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={buttonsEnabled}
                  onClick={() => setButtonsEnabled((current) => !current)}
                  className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition ${
                    buttonsEnabled ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                      buttonsEnabled ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              {buttonsEnabled && (
                <div className="mt-5 space-y-4">
                  {buttons.map((button, index) => (
                    <div
                      key={button.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                            {index + 1}
                          </span>
                          <p className="text-sm font-bold text-slate-800">
                            Button {index + 1}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setButtons((current) =>
                              current.filter((item) => item.id !== button.id)
                            )
                          }
                          aria-label={`Remove button ${index + 1}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <FieldLabel>Button type</FieldLabel>
                      <div className="relative mb-4">
                        <select
                          value={button.type}
                          onChange={(e) =>
                            updateButton(
                              button.id,
                              "type",
                              e.target.value
                            )
                          }
                          className={`${inputClass} appearance-none pr-10`}
                        >
                          <option value="QUICK_REPLY">Quick reply</option>
                          <option value="URL">Visit website</option>
                          <option value="PHONE_NUMBER">Call phone number</option>
                        </select>
                        <ChevronDown
                          size={15}
                          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                      </div>

                      <FieldLabel>Button label</FieldLabel>
                      <input
                        value={button.text}
                        onChange={(e) =>
                          updateButton(button.id, "text", e.target.value)
                        }
                        maxLength={25}
                        placeholder="e.g. Learn more"
                        className={inputClass}
                      />

                      {button.type !== "QUICK_REPLY" && (
                        <div className="mt-4">
                          <FieldLabel>
                            {button.type === "URL" ? "Website URL" : "Phone number"}
                          </FieldLabel>
                          <div className="relative">
                            {button.type === "URL" ? (
                              <Link2
                                size={16}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                              />
                            ) : (
                              <MessageCircle
                                size={16}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                              />
                            )}
                            <input
                              value={button.value}
                              onChange={(e) =>
                                updateButton(
                                  button.id,
                                  "value",
                                  e.target.value
                                )
                              }
                              placeholder={
                                button.type === "URL"
                                  ? "https://www.aaryaloans.com"
                                  : "+918976604177"
                              }
                              className={`${inputClass} pl-10`}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={addButton}
                    disabled={buttons.length >= 3}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={16} />
                    Add button {buttons.length >= 3 ? "(maximum reached)" : ""}
                  </button>
                  <p className="text-xs leading-5 text-slate-400">
                    This editor is a simplified UI. Button combinations and
                    limits must be validated against the current Meta template
                    API requirements before submission.
                  </p>
                </div>
              )}
            </section>

            {/* Compliance */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-950">
                    Policy & quality check
                  </h2>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    Review your content before submitting it for approval.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  "The message is relevant to the selected category.",
                  "Variables have meaningful example values.",
                  "The content is accurate and does not guarantee loan approval.",
                  "The intended message follows WhatsApp policies and applicable consent requirements.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <p className="text-sm leading-5 text-slate-600">{item}</p>
                  </div>
                ))}
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
                />
                <span className="text-sm leading-6 text-slate-600">
                  I have reviewed this template and confirm it is intended for
                  a legitimate use case and complies with applicable Meta
                  policies and customer communication requirements.
                </span>
              </label>
            </section>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/admin/templates"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                <ArrowLeft size={16} />
                Cancel
              </Link>
              <button
                type="button"
                onClick={handleReview}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Review template
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          {/* Right: live preview */}
          <aside className="space-y-5 2xl:sticky 2xl:top-6">
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="text-sm font-bold text-slate-950">
                    Live preview
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Your message as it is being built
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Smartphone size={18} />
                </div>
              </div>

              <div className="bg-[#e8eee6] p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <MessageCircle size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Aarya Loans Solution
                    </p>
                    <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                      <BadgeCheck size={12} className="text-blue-600" />
                      Business account preview
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                  {headerEnabled && header.trim() && (
                    <p className="mb-3 text-sm font-bold text-slate-900">
                      {header}
                    </p>
                  )}

                  {body.trim() ? (
                    <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                      {renderPreviewText(body)}
                    </p>
                  ) : (
                    <p className="text-sm italic text-slate-400">
                      Your message will appear here...
                    </p>
                  )}

                  {footerEnabled && footer.trim() && (
                    <p className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-400">
                      {footer}
                    </p>
                  )}

                  <p className="mt-3 text-right text-[10px] text-slate-400">
                    Template preview
                  </p>
                </div>

                {buttonsEnabled && buttons.length > 0 && (
                  <div className="mt-2 space-y-2">
                    {buttons.map((button) => (
                      <div
                        key={button.id}
                        className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 text-sm font-semibold text-blue-600 shadow-sm"
                      >
                        {button.type === "URL" ? (
                          <Link2 size={14} />
                        ) : button.type === "PHONE_NUMBER" ? (
                          <MessageCircle size={14} />
                        ) : (
                          <ArrowRight size={14} />
                        )}
                        {button.text || "Button label"}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-slate-500">
                    Content completeness
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {
                      [
                        Boolean(name.trim()),
                        Boolean(body.trim()),
                        variablesValid,
                        buttonsValid,
                        consent,
                      ].filter(Boolean).length
                    }{" "}
                    / 5
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all"
                    style={{
                      width: `${
                        ([
                          Boolean(name.trim()),
                          Boolean(body.trim()),
                          variablesValid,
                          buttonsValid,
                          consent,
                        ].filter(Boolean).length /
                          5) *
                        100
                      }%`,
                    }}
                  />
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  This is a local checklist, not a Meta approval prediction.
                </p>
              </div>
            </section>

            {/* Template info */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900">
                Template overview
              </h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Category</span>
                  <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
                    {category}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Language</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {language}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Variables</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {variables.length}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Buttons</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {buttonCount}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Status</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    <Clock3 size={12} />
                    Not submitted
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-3">
                <div className="flex items-start gap-2">
                  <CircleHelp
                    size={16}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <p className="text-xs leading-5 text-slate-600">
                    Template submission requires a backend connected to the
                    correct Meta WhatsApp Business Account. Keep credentials
                    server-side.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-gradient-to-br from-[#0b1735] to-[#174a92] p-5 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <ShieldCheck size={19} />
              </div>
              <h3 className="mt-4 text-sm font-bold">
                Designed for compliant messaging
              </h3>
              <p className="mt-2 text-xs leading-5 text-blue-100/80">
                Use approved templates, accurate product disclosures, valid
                opt-in, and opt-out suppression when sending messages.
              </p>
            </section>
          </aside>
        </div>
      </div>

      {/* Review modal */}
      {showReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setShowReview(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
            className="my-auto w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Eye size={22} />
                </div>
                <h2
                  id="review-title"
                  className="mt-4 text-xl font-bold text-slate-950"
                >
                  Review template details
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Verify the template configuration before preparing the
                  submission.
                </p>
              </div>
              <button
                onClick={() => setShowReview(false)}
                aria-label="Close review"
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 p-4">
              <div>
                <p className="text-xs text-slate-400">Template name</p>
                <p className="mt-1 break-all font-mono text-sm font-bold text-slate-900">
                  {name}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Category</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {category}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Language</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {language}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-400">Message body</p>
                <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                  {body}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Variables</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {variables.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Buttons</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {buttonCount}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
              <AlertTriangle
                size={17}
                className="mt-0.5 shrink-0 text-amber-700"
              />
              <p className="text-xs leading-5 text-amber-900">
                Continuing only prepares a local preview. It does not submit
                the template to Meta or make it available for sending.
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                onClick={() => setShowReview(false)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue editing
              </button>
              <button
                onClick={handleSubmit}
                disabled={!canReview || saving}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Preparing..." : "Confirm configuration"}
                {!saving && <ArrowRight size={16} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
