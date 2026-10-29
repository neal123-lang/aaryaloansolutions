
"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  CreditCard,
  Database,
  Download,
  Eye,
  EyeOff,
  FileText,
  Globe,
  KeyRound,
  Laptop,
  Lock,
  LockKeyhole,
  LogOut,
  Mail,
  MessageCircle,
  Monitor,
  Moon,
  Palette,
  RefreshCw,
  Save,
  Search,
  Settings2,
  Shield,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  User,
  Users,
  Webhook,
  X,
  Zap,
} from "lucide-react";

type Section =
  | "General"
  | "Company"
  | "Security"
  | "Notifications"
  | "WhatsApp"
  | "Preferences"
  | "Data & privacy";

const navigation: {
  title: string;
  items: { name: Section; description: string; icon: typeof User }[];
}[] = [
  {
    title: "WORKSPACE",
    items: [
      {
        name: "General",
        description: "Your profile and workspace",
        icon: User,
      },
      {
        name: "Company",
        description: "Business information",
        icon: Building2,
      },
      {
        name: "Preferences",
        description: "Appearance and defaults",
        icon: Palette,
      },
    ],
  },
  {
    title: "ACCOUNT & SECURITY",
    items: [
      {
        name: "Security",
        description: "Password and sessions",
        icon: ShieldCheck,
      },
      {
        name: "Notifications",
        description: "Alerts and email updates",
        icon: Bell,
      },
    ],
  },
  {
    title: "INTEGRATIONS & DATA",
    items: [
      {
        name: "WhatsApp",
        description: "Messaging configuration",
        icon: MessageCircle,
      },
      {
        name: "Data & privacy",
        description: "Export and data controls",
        icon: Database,
      },
    ],
  },
];

const initialProfile = {
  name: "System Administrator",
  email: "admin@aaryaloans.com",
  phone: "+91 8976604177",
  jobTitle: "Workspace Administrator",
  timezone: "Asia/Kolkata",
  language: "English",
};

const initialCompany = {
  name: "Aarya Loans Solution Pvt. Ltd.",
  website: "https://www.aaryaloans.com",
  email: "info@aaryaloans.com",
  phone: "+91 8976604177",
  address: "Kolkata, West Bengal, India",
  currency: "INR",
  timezone: "Asia/Kolkata",
};

const initialNotifications = {
  campaignComplete: true,
  campaignFailed: true,
  deliveryAlerts: true,
  teamInvitations: true,
  securityAlerts: true,
  weeklyReport: false,
  productUpdates: false,
};

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
        checked ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`inline-block h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-[22px]" : "translate-x-[3px]"
        }`}
      />
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
}) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-xs font-bold text-slate-700">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
      />
      {hint && <span className="block text-xs leading-5 text-slate-400">{hint}</span>}
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-xs font-bold text-slate-700">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function SettingsCard({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description?: string;
  icon: typeof User;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
          <Icon size={19} />
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-900">{title}</h2>
          {description && (
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-5 p-5 sm:p-6">{children}</div>
    </section>
  );
}

function PreferenceRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} label={title} />
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
        {eyebrow}
      </p>
      <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function SettingsPage() {
  const [section, setSection] = useState<Section>("General");
  const [profile, setProfile] = useState(initialProfile);
  const [company, setCompany] = useState(initialCompany);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [appearance, setAppearance] = useState("light");
  const [compactMode, setCompactMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("+91 77383 04999");
  const [phoneNumberId, setPhoneNumberId] = useState("1479220138598472");
  const [wabaId, setWabaId] = useState("2168806684064550");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [search, setSearch] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [exportStatus, setExportStatus] = useState("");
  const [twoFactor, setTwoFactor] = useState(false);
  const [sessionAlerts, setSessionAlerts] = useState(true);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [autoLogout, setAutoLogout] = useState("30");

  function notify(message: string) {
    setSavedMessage(message);
    window.setTimeout(() => setSavedMessage(""), 4000);
  }

  function updateProfile<K extends keyof typeof initialProfile>(
    key: K,
    value: (typeof initialProfile)[K]
  ) {
    setProfile((current) => ({ ...current, [key]: value }));
  }

  function updateCompany<K extends keyof typeof initialCompany>(
    key: K,
    value: (typeof initialCompany)[K]
  ) {
    setCompany((current) => ({ ...current, [key]: value }));
  }

  function updateNotification(
    key: keyof typeof initialNotifications,
    value: boolean
  ) {
    setNotifications((current) => ({ ...current, [key]: value }));
  }

  function saveSettings() {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      notify(
        "Settings updated in this page's temporary state. Connect your backend to persist changes."
      );
    }, 500);
  }

  function exportSettings() {
    const payload = {
      profile,
      company,
      notifications,
      appearance,
      compactMode,
      securityPreferences: {
        twoFactor,
        sessionAlerts,
        loginAlerts,
        autoLogout,
      },
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "aarya-workspace-settings.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setExportStatus("Settings configuration exported.");
    window.setTimeout(() => setExportStatus(""), 3000);
  }

  const filteredNavigation = navigation
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        `${item.name} ${item.description}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0);

  const activeDescription: Record<Section, string> = {
    General: "Personal details and account preferences.",
    Company: "Your business identity and default workspace settings.",
    Security: "Manage authentication and account protection.",
    Notifications: "Choose which events should reach your inbox.",
    WhatsApp: "Configure the WhatsApp account used by your CRM.",
    Preferences: "Personalise the look and feel of your workspace.",
    "Data & privacy": "Export your configuration and review data controls.",
  };

  return (
    <main className="min-h-screen bg-[#f6f8fc] pb-12 text-slate-900">
      <div className="mx-auto max-w-[1600px] space-y-6 py-4 sm:py-6 lg:py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <span>Workspace</span>
          <ChevronRight size={13} />
          <span>Administration</span>
          <ChevronRight size={13} />
          <span className="font-semibold text-slate-700">Settings</span>
        </div>

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-blue-700">
              <Settings2 size={12} />
              Workspace control centre
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#101b35] sm:text-[34px]">
              Settings
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Fine-tune your workspace, account security, and integrations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={exportSettings}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <Download size={15} />
              Export settings
            </button>
            <button
              onClick={saveSettings}
              disabled={saving}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-70"
            >
              {saving ? (
                <RefreshCw size={15} className="animate-spin" />
              ) : (
                <Save size={15} />
              )}
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>

        {savedMessage && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900"
          >
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <p className="flex-1">{savedMessage}</p>
            <button onClick={() => setSavedMessage("")}>
              <X size={16} />
            </button>
          </div>
        )}

        {/* Hero */}
        <section className="relative overflow-hidden rounded-[26px] bg-[#101b38] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-40 h-[360px] w-[360px] rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-[-180px] right-[18%] h-[300px] w-[300px] rounded-full bg-violet-500/15 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-blue-100">
                <Zap size={13} className="text-sky-300" />
                Aarya Loans Solution
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Everything in control.
                <span className="text-[#88b4ff]"> Exactly as it should be.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
                One place to manage your business identity, account
                preferences, security, notifications, and CRM integrations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-[350px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck size={15} className="text-emerald-400" />
                  Account security
                </div>
                <p className="mt-3 text-lg font-bold">
                  {twoFactor ? "2FA enabled" : "Needs review"}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {twoFactor
                    ? "Preference enabled"
                    : "Review security settings"}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <MessageCircle size={15} className="text-emerald-400" />
                  WhatsApp API
                </div>
                <p className="mt-3 text-lg font-bold">Configuration</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Verify connection status
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Settings layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-6">
            <div className="relative mb-4 mt-1">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Find a setting..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>

            <nav className="space-y-5">
              {filteredNavigation.map((group) => (
                <div key={group.title}>
                  <p className="mb-2 px-3 text-[9px] font-bold tracking-[0.17em] text-slate-400">
                    {group.title}
                  </p>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const selected = section === item.name;

                      return (
                        <button
                          key={item.name}
                          onClick={() => setSection(item.name)}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                            selected
                              ? "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                          }`}
                        >
                          <Icon
                            size={18}
                            className={selected ? "text-blue-600" : "text-slate-400"}
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-bold">
                              {item.name}
                            </span>
                            <span
                              className={`mt-1 block text-[10px] leading-4 ${
                                selected ? "text-blue-600/80" : "text-slate-400"
                              }`}
                            >
                              {item.description}
                            </span>
                          </span>
                          {selected && (
                            <ChevronRight size={15} className="shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <CircleHelp size={18} />
              </div>
              <p className="mt-3 text-xs font-bold text-slate-800">
                Need assistance?
              </p>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">
                Contact your workspace administrator for help with account
                configuration.
              </p>
              <a
                href="mailto:info@aaryaloans.com"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
              >
                Contact support <ArrowRight size={13} />
              </a>
            </div>
          </aside>

          {/* Main settings content */}
          <div className="min-w-0 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Settings2 size={14} />
                  Settings / {section}
                </div>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-950">
                  {section}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {activeDescription[section]}
                </p>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-500 sm:inline-flex">
                <Clock3 size={12} />
                Workspace settings
              </span>
            </div>

            {section === "General" && (
              <>
                <SettingsCard
                  title="Personal information"
                  description="Your identity and contact details within the workspace."
                  icon={User}
                >
                  <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-xl font-bold text-white shadow-lg shadow-blue-600/20">
                      {profile.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-900">{profile.name}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {profile.jobTitle}
                      </p>
                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">
                        <ShieldCheck size={12} />
                        Workspace account
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Full name"
                      value={profile.name}
                      onChange={(v) => updateProfile("name", v)}
                    />
                    <Field
                      label="Job title"
                      value={profile.jobTitle}
                      onChange={(v) => updateProfile("jobTitle", v)}
                    />
                    <Field
                      label="Email address"
                      type="email"
                      value={profile.email}
                      onChange={(v) => updateProfile("email", v)}
                    />
                    <Field
                      label="Phone number"
                      value={profile.phone}
                      onChange={(v) => updateProfile("phone", v)}
                    />
                  </div>
                </SettingsCard>

                <SettingsCard
                  title="Regional settings"
                  description="Set your preferred language and local timezone."
                  icon={Globe}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <SelectField
                      label="Language"
                      value={profile.language}
                      onChange={(v) => updateProfile("language", v)}
                      options={[
                        { label: "English", value: "English" },
                        { label: "বাংলা (Bengali)", value: "Bengali" },
                        { label: "हिन्दी (Hindi)", value: "Hindi" },
                      ]}
                    />
                    <SelectField
                      label="Timezone"
                      value={profile.timezone}
                      onChange={(v) => updateProfile("timezone", v)}
                      options={[
                        {
                          label: "India Standard Time",
                          value: "Asia/Kolkata",
                        },
                        { label: "Coordinated Universal Time", value: "UTC" },
                        { label: "Central European Time", value: "Europe/Berlin" },
                      ]}
                    />
                  </div>
                </SettingsCard>
              </>
            )}

            {section === "Company" && (
              <>
                <SettingsCard
                  title="Business profile"
                  description="The company information used across your workspace."
                  icon={Building2}
                >
                  <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#101b38] text-white">
                      <Building2 size={25} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{company.name}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Business profile
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Registered business name"
                      value={company.name}
                      onChange={(v) => updateCompany("name", v)}
                    />
                    <Field
                      label="Website"
                      value={company.website}
                      onChange={(v) => updateCompany("website", v)}
                    />
                    <Field
                      label="Business email"
                      value={company.email}
                      onChange={(v) => updateCompany("email", v)}
                    />
                    <Field
                      label="Business phone"
                      value={company.phone}
                      onChange={(v) => updateCompany("phone", v)}
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Business address"
                        value={company.address}
                        onChange={(v) => updateCompany("address", v)}
                      />
                    </div>
                  </div>
                </SettingsCard>

                <SettingsCard
                  title="Workspace defaults"
                  description="Regional defaults used when creating reports and records."
                  icon={Globe}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <SelectField
                      label="Default currency"
                      value={company.currency}
                      onChange={(v) => updateCompany("currency", v)}
                      options={[
                        { label: "INR — Indian Rupee", value: "INR" },
                        { label: "USD — US Dollar", value: "USD" },
                        { label: "EUR — Euro", value: "EUR" },
                      ]}
                    />
                    <SelectField
                      label="Workspace timezone"
                      value={company.timezone}
                      onChange={(v) => updateCompany("timezone", v)}
                      options={[
                        {
                          label: "India Standard Time",
                          value: "Asia/Kolkata",
                        },
                        { label: "UTC", value: "UTC" },
                        { label: "Europe/Berlin", value: "Europe/Berlin" },
                      ]}
                    />
                  </div>
                </SettingsCard>
              </>
            )}

            {section === "Security" && (
              <>
                <SettingsCard
                  title="Password & authentication"
                  description="Protect your account with strong authentication practices."
                  icon={LockKeyhole}
                >
                  <div className="space-y-4">
                    <div className="relative">
                      <Field
                        label="Current password"
                        type={showPassword ? "text" : "password"}
                        value={currentPassword}
                        onChange={setCurrentPassword}
                        placeholder="Enter current password"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-[34px] rounded-md p-1 text-slate-400 hover:text-slate-700"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="New password"
                        type="password"
                        value={newPassword}
                        onChange={setNewPassword}
                        placeholder="Create a strong password"
                      />
                      <Field
                        label="Confirm new password"
                        type="password"
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                        placeholder="Repeat new password"
                      />
                    </div>
                    <p className="text-xs leading-5 text-slate-400">
                      Password changes require server-side authentication,
                      validation, and secure password hashing.
                    </p>
                    <button
                      onClick={() => {
                        if (!currentPassword || !newPassword || !confirmPassword) {
                          notify("Complete all password fields.");
                        } else if (newPassword.length < 12) {
                          notify("Use at least 12 characters for this example.");
                        } else if (newPassword !== confirmPassword) {
                          notify("The new passwords do not match.");
                        } else {
                          notify(
                            "Validation passed locally. Connect your authentication API to change the password."
                          );
                        }
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Validate password change
                    </button>
                  </div>
                </SettingsCard>

                <SettingsCard
                  title="Additional protection"
                  description="Configure account security preferences."
                  icon={ShieldCheck}
                >
                  <PreferenceRow
                    title="Two-factor authentication"
                    description="Require an additional verification step when signing in."
                    checked={twoFactor}
                    onChange={setTwoFactor}
                  />
                  <div className="border-t border-slate-100" />
                  <PreferenceRow
                    title="New sign-in alerts"
                    description="Receive a notification when your account signs in from a new device."
                    checked={loginAlerts}
                    onChange={setLoginAlerts}
                  />
                  <div className="border-t border-slate-100" />
                  <PreferenceRow
                    title="Session activity alerts"
                    description="Get alerts for unusual account activity."
                    checked={sessionAlerts}
                    onChange={setSessionAlerts}
                  />
                  <div className="border-t border-slate-100" />
                  <SelectField
                    label="Automatic session timeout"
                    value={autoLogout}
                    onChange={setAutoLogout}
                    options={[
                      { label: "15 minutes", value: "15" },
                      { label: "30 minutes", value: "30" },
                      { label: "60 minutes", value: "60" },
                      { label: "Never (not recommended)", value: "never" },
                    ]}
                  />
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex gap-2.5">
                      <AlertTriangle
                        size={17}
                        className="mt-0.5 shrink-0 text-amber-700"
                      />
                      <p className="text-xs leading-5 text-amber-900">
                        These controls only update the interface. Enforce
                        two-factor authentication, session expiry, and login
                        alerts through your authentication provider.
                      </p>
                    </div>
                  </div>
                </SettingsCard>
              </>
            )}

            {section === "Notifications" && (
              <>
                <SettingsCard
                  title="Campaign notifications"
                  description="Stay informed about important messaging events."
                  icon={Bell}
                >
                  <PreferenceRow
                    title="Campaign completed"
                    description="Notify me when a campaign finishes processing."
                    checked={notifications.campaignComplete}
                    onChange={(v) => updateNotification("campaignComplete", v)}
                  />
                  <div className="border-t border-slate-100" />
                  <PreferenceRow
                    title="Campaign failures"
                    description="Alert me when a campaign fails or encounters errors."
                    checked={notifications.campaignFailed}
                    onChange={(v) => updateNotification("campaignFailed", v)}
                  />
                  <div className="border-t border-slate-100" />
                  <PreferenceRow
                    title="Delivery updates"
                    description="Receive important delivery and message-status alerts."
                    checked={notifications.deliveryAlerts}
                    onChange={(v) => updateNotification("deliveryAlerts", v)}
                  />
                </SettingsCard>

                <SettingsCard
                  title="Workspace notifications"
                  description="Control team and product communications."
                  icon={Mail}
                >
                  <PreferenceRow
                    title="Team invitations"
                    description="Notify me when team members are invited or join."
                    checked={notifications.teamInvitations}
                    onChange={(v) => updateNotification("teamInvitations", v)}
                  />
                  <div className="border-t border-slate-100" />
                  <PreferenceRow
                    title="Security alerts"
                    description="Important account security and access warnings."
                    checked={notifications.securityAlerts}
                    onChange={(v) => updateNotification("securityAlerts", v)}
                  />
                  <div className="border-t border-slate-100" />
                  <PreferenceRow
                    title="Weekly performance report"
                    description="Receive a weekly CRM activity summary."
                    checked={notifications.weeklyReport}
                    onChange={(v) => updateNotification("weeklyReport", v)}
                  />
                  <div className="border-t border-slate-100" />
                  <PreferenceRow
                    title="Product announcements"
                    description="Receive product news and optional feature updates."
                    checked={notifications.productUpdates}
                    onChange={(v) => updateNotification("productUpdates", v)}
                  />
                </SettingsCard>
              </>
            )}

            {section === "WhatsApp" && (
              <>
                <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <AlertTriangle
                    size={19}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />
                  <div>
                    <p className="text-sm font-bold text-amber-950">
                      Verify your WhatsApp account before sending
                    </p>
                    <p className="mt-1 text-xs leading-5 text-amber-900/80">
                      These are configuration references, not live-verified
                      Meta account details. Confirm the correct WABA ownership
                      before retrying phone number registration.
                    </p>
                  </div>
                </div>

                <SettingsCard
                  title="WhatsApp Cloud API"
                  description="Set the identifiers used by your server-side messaging integration."
                  icon={MessageCircle}
                >
                  <Field
                    label="WhatsApp phone number"
                    value={phoneNumber}
                    onChange={setPhoneNumber}
                  />
                  <Field
                    label="Phone Number ID"
                    value={phoneNumberId}
                    onChange={setPhoneNumberId}
                  />
                  <Field
                    label="WhatsApp Business Account ID"
                    value={wabaId}
                    onChange={setWabaId}
                  />
                  <Field
                    label="Webhook callback URL"
                    value={webhookUrl}
                    onChange={setWebhookUrl}
                    placeholder="https://yourdomain.com/api/webhooks/whatsapp"
                    hint="Your server must implement Meta webhook verification and event handling."
                  />
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-start gap-3">
                      <Lock size={17} className="mt-0.5 text-slate-500" />
                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          Access tokens are managed on the server
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Do not store Meta access tokens, app secrets, or
                          verification secrets in client-side settings or
                          browser storage.
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      notify(
                        "WhatsApp settings updated locally only. Connect a server-side API and verify WABA ownership before applying these values."
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <Save size={15} />
                    Save integration draft
                  </button>
                  <a
                    href="/admin/whatsapp-account"
                    className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-800"
                  >
                    Open WhatsApp account dashboard
                    <ArrowRight size={14} />
                  </a>
                </SettingsCard>

                <SettingsCard
                  title="Messaging safeguards"
                  description="Recommended controls for compliant CRM messaging."
                  icon={ShieldCheck}
                >
                  {[
                    "Use approved message templates where required.",
                    "Send only to contacts with valid WhatsApp opt-in.",
                    "Honor opt-outs and suppress unsubscribed contacts.",
                    "Record delivery status and API errors server-side.",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />
                      <p className="text-xs leading-5 text-slate-600">{item}</p>
                    </div>
                  ))}
                </SettingsCard>
              </>
            )}

            {section === "Preferences" && (
              <>
                <SettingsCard
                  title="Appearance"
                  description="Choose the visual style for your workspace."
                  icon={Palette}
                >
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        value: "light",
                        label: "Light",
                        icon: Sun,
                        description: "Bright and clear",
                      },
                      {
                        value: "dark",
                        label: "Dark",
                        icon: Moon,
                        description: "Low-light viewing",
                      },
                      {
                        value: "system",
                        label: "System",
                        icon: Monitor,
                        description: "Follow device settings",
                      },
                    ].map((option) => {
                      const Icon = option.icon;
                      const selected = appearance === option.value;
                      return (
                        <button
                          key={option.value}
                          onClick={() => setAppearance(option.value)}
                          className={`rounded-2xl border p-4 text-left transition ${
                            selected
                              ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                              selected
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <Icon size={19} />
                          </div>
                          <p className="mt-4 text-sm font-bold text-slate-900">
                            {option.label}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {option.description}
                          </p>
                          {selected && (
                            <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-blue-600">
                              <Check size={12} /> Selected
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="border-t border-slate-100 pt-5">
                    <PreferenceRow
                      title="Compact layout"
                      description="Reduce spacing to display more rows on screen."
                      checked={compactMode}
                      onChange={setCompactMode}
                    />
                  </div>
                  <p className="text-xs leading-5 text-slate-400">
                    Appearance selection is stored in this page's state. Apply
                    it to your global theme provider to change the entire CRM.
                  </p>
                </SettingsCard>

                <SettingsCard
                  title="Default workspace behaviour"
                  description="Set useful defaults for everyday CRM work."
                  icon={Laptop}
                >
                  <SelectField
                    label="Default landing page"
                    value={section}
                    onChange={(value) => {
                      if (navigation.some((g) => g.items.some((i) => i.name === value))) {
                        setSection(value as Section);
                      }
                    }}
                    options={navigation.flatMap((group) =>
                      group.items.map((item) => ({
                        label: item.name,
                        value: item.name,
                      }))
                    )}
                  />
                  <PreferenceRow
                    title="Confirm sensitive actions"
                    description="Show confirmation before destructive actions."
                    checked={true}
                    onChange={() =>
                      notify(
                        "Sensitive action confirmations should be enforced by each relevant feature."
                      )
                    }
                  />
                </SettingsCard>
              </>
            )}

            {section === "Data & privacy" && (
              <>
                <SettingsCard
                  title="Export configuration"
                  description="Download a local copy of the settings currently shown on this page."
                  icon={Download}
                >
                  <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">
                        Workspace settings export
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        JSON format · Profile, company, notification and
                        preference values
                      </p>
                    </div>
                    <button
                      onClick={exportSettings}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <Download size={14} />
                      Export JSON
                    </button>
                  </div>
                  {exportStatus && (
                    <p className="text-xs font-medium text-emerald-700">
                      {exportStatus}
                    </p>
                  )}
                </SettingsCard>

                <SettingsCard
                  title="Data retention & privacy"
                  description="Controls to consider when connecting your production backend."
                  icon={Database}
                >
                  {[
                    {
                      title: "Customer contact data",
                      description:
                        "Apply retention rules and access controls to customer records.",
                    },
                    {
                      title: "Campaign history",
                      description:
                        "Retain send logs, delivery events, and error records for operational needs.",
                    },
                    {
                      title: "Audit trail",
                      description:
                        "Track changes to roles, integrations, and sensitive settings.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        <Shield size={17} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex gap-2.5">
                      <AlertTriangle
                        size={17}
                        className="mt-0.5 shrink-0 text-amber-700"
                      />
                      <p className="text-xs leading-5 text-amber-900">
                        This page does not delete customer data or change
                        retention rules. Implement authorised, auditable
                        server-side workflows for those operations.
                      </p>
                    </div>
                  </div>
                </SettingsCard>

                <SettingsCard
                  title="Danger zone"
                  description="Sensitive account actions require additional safeguards."
                  icon={AlertTriangle}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">
                        Reset local settings
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Restore the editable settings on this page to their
                        initial example values. This does not affect a server.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowConfirm(true)}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 text-xs font-bold text-rose-600 hover:bg-rose-50"
                    >
                      <RefreshCw size={14} />
                      Reset local state
                    </button>
                  </div>
                </SettingsCard>
              </>
            )}

            {/* Bottom action bar */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-5">
              <div>
                <p className="text-xs font-bold text-slate-800">
                  Keep your workspace up to date
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Changes currently remain in browser memory.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setProfile(initialProfile);
                    setCompany(initialCompany);
                    setNotifications(initialNotifications);
                    notify("Profile, company, and notification fields reset.");
                  }}
                  className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Reset form
                </button>
                <button
                  onClick={saveSettings}
                  disabled={saving}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-5 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-70"
                >
                  <Save size={14} />
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-2 text-[10px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock size={12} />
                Secure workspace design
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={12} />
                Access controls require backend enforcement
              </span>
              <span>Aarya Loans Solution</span>
            </div>
          </div>
        </div>

        {/* Reset confirmation */}
        {showConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reset-title"
              className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                <AlertTriangle size={22} />
              </div>
              <h3
                id="reset-title"
                className="mt-4 text-lg font-bold text-slate-950"
              >
                Reset local settings?
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                This restores the editable profile, company, notification,
                WhatsApp, and preference values to their initial examples.
                It does not change your production account.
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setProfile(initialProfile);
                    setCompany(initialCompany);
                    setNotifications(initialNotifications);
                    setAppearance("light");
                    setCompactMode(false);
                    setTwoFactor(false);
                    setSessionAlerts(true);
                    setLoginAlerts(true);
                    setAutoLogout("30");
                    setPhoneNumber("+91 77383 04999");
                    setPhoneNumberId("1479220138598472");
                    setWabaId("2168806684064550");
                    setWebhookUrl("");
                    setCurrentPassword("");
                    setNewPassword("");
                    setConfirmPassword("");
                    setShowConfirm(false);
                    notify("Local settings reset to their initial values.");
                  }}
                  className="h-10 rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700"
                >
                  Reset settings
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
