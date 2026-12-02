"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  Command,
  MessageSquareText,
  Settings2,
  UserRound,
  LogOut,
  ShieldCheck,
  HelpCircle,
  X,
  CheckCheck,
  Clock3,
  Menu,
} from "lucide-react";

const routeLabels: Record<string, string> = {
  admin: "Admin",
  dashboard: "Dashboard",
  contacts: "All Contacts",
  "contact-lists": "Contact Lists",
  campaigns: "Campaigns",
  create: "Create Campaign",
  templates: "Message Templates",
  reports: "Delivery Reports",
  whatsapp: "WhatsApp Account",
  team: "Team & Access",
  settings: "Settings",

  login: "Login",
};

type HeaderUser = {
  name: string;
  email: string;
  role: "SUPER_ADMIN" | "ADMIN";
};

const roleLabel = (role: HeaderUser["role"]) =>
  role === "SUPER_ADMIN" ? "Super Admin" : "Admin";

const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "?";

export default function AppHeader() {
  const pathname = usePathname();

  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [user, setUser] = useState<HeaderUser | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  // Load the signed-in admin (skipped on the login page).
  useEffect(() => {
    if (pathname === "/admin/login") {
      setUser(null);
      return;
    }

    let cancelled = false;

    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (!response.ok) return;

        const data = await response.json();
        if (!cancelled && data?.admin) setUser(data.admin);
      } catch {
        // The header still works without the name.
      }
    }

    loadUser();

    // The Settings page fires this after the profile is saved.
    window.addEventListener("admin-profile-updated", loadUser);

    return () => {
      cancelled = true;
      window.removeEventListener("admin-profile-updated", loadUser);
    };
  }, [pathname]);

  async function signOut() {
    setSigningOut(true);

    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Even if the request fails, go to the login page.
    }

    window.location.assign("/login");
  }

  const segments = pathname.split("/").filter(Boolean);
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) return null;

  const breadcrumbItems = segments.map((segment, index) => ({
    label:
      routeLabels[segment] ??
      segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()),
    href: "/" + segments.slice(0, index + 1).join("/"),
    current: index === segments.length - 1,
  }));

  const searchItems = [
    { label: "Dashboard", href: "/admin/dashboard", category: "Overview" },
    { label: "All Contacts", href: "/admin/contacts", category: "Contacts" },
    {
      label: "Contact Lists",
      href: "/admin/contact-lists",
      category: "Contacts",
    },
    { label: "Campaigns", href: "/admin/campaigns", category: "Campaigns" },
    {
      label: "Create Campaign",
      href: "/admin/campaigns/create",
      category: "Campaigns",
    },
    {
      label: "Message Templates",
      href: "/admin/templates",
      category: "Campaigns",
    },
    {
      label: "Delivery Reports",
      href: "/admin/reports",
      category: "Analytics",
    },
    {
      label: "WhatsApp Account",
      href: "/admin/whatsapp",
      category: "Integrations",
    },
    { label: "Team & Access", href: "/admin/team", category: "Workspace" },
    { label: "Settings", href: "/admin/settings", category: "Workspace" },
  ];

  const filteredSearchItems = searchItems.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6 xl:px-8">
        {/* Breadcrumbs */}
        <div className="min-w-0 flex-1">
          <div className="mb-1 hidden items-center gap-1.5 text-[10px] font-medium text-slate-400 sm:flex">
            <span>Workspace</span>
            <ChevronRight size={12} />
            <span className="text-slate-500">Administration</span>
          </div>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap"
          >
            {breadcrumbItems.map((item, index) => (
              <div
                key={item.href}
                className="flex min-w-0 items-center gap-1.5"
              >
                {index > 0 && (
                  <ChevronRight size={14} className="shrink-0 text-slate-300" />
                )}

                {item.current ? (
                  <span className="truncate text-sm font-bold text-slate-900 sm:text-base">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="truncate text-xs font-medium text-slate-400 transition hover:text-blue-600"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Search */}
        <div className="relative hidden w-full max-w-[330px] md:block">
          <div className="flex h-10 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/[0.07]">
            <Search size={16} className="shrink-0 text-slate-400" />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setSearchOpen(false);
                  setSearch("");
                }

                if (event.key === "Enter" && filteredSearchItems[0]) {
                  window.location.assign(filteredSearchItems[0].href);
                }
              }}
              placeholder="Search workspace..."
              aria-label="Search admin pages"
              className="min-w-0 flex-1 bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
            />

            <kbd className="flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-1 text-[9px] font-medium text-slate-400">
              <Command size={10} /> K
            </kbd>
          </div>

          {searchOpen && search && (
            <>
              <button
                aria-label="Close search results"
                className="fixed inset-0 z-30 cursor-default"
                onClick={() => setSearchOpen(false)}
              />

              <div className="absolute left-0 right-0 top-12 z-40 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10">
                <p className="px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
                  Pages & workspace
                </p>

                {filteredSearchItems.length ? (
                  filteredSearchItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setSearch("");
                        setSearchOpen(false);
                      }}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-slate-50"
                    >
                      <span className="text-xs font-medium text-slate-700">
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {item.category}
                      </span>
                    </Link>
                  ))
                ) : (
                  <p className="px-3 py-5 text-center text-xs text-slate-400">
                    No matching pages found.
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setSearch("");
              // On mobile, focus a dedicated search UI in a future iteration.
            }}
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 md:hidden"
          >
            <Search size={19} />
          </button>

          {/* WhatsApp connection indicator */}
          {/* <Link
            href="/admin/whatsapp"
            className="hidden h-10 items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 transition hover:bg-amber-100 sm:flex"
            title="Configure WhatsApp API"
          >
            <MessageSquareText size={15} className="text-amber-600" />
            <span className="text-[10px] font-semibold text-amber-700">
              Not connected
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          </Link> */}

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((value) => !value);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              className={[
                "relative flex h-10 w-10 items-center justify-center rounded-xl border transition",
                notificationsOpen
                  ? "border-blue-200 bg-blue-50 text-blue-600"
                  : "border-transparent text-slate-500 hover:border-slate-200 hover:bg-slate-50",
              ].join(" ")}
            >
              <Bell size={19} strokeWidth={1.8} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-orange-500" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 top-12 z-50 w-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 sm:w-[340px]">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Notifications
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Workspace updates
                    </p>
                  </div>
                  <button
                    onClick={() => setNotificationsOpen(false)}
                    aria-label="Close notifications"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <MessageSquareText size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        WhatsApp setup required
                      </p>
                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        Connect your official Meta WhatsApp Business API to
                        start managing campaigns.
                      </p>
                      <Link
                        href="/admin/whatsapp"
                        onClick={() => setNotificationsOpen(false)}
                        className="mt-2 inline-flex text-[11px] font-semibold text-blue-600 hover:text-blue-700"
                      >
                        Configure account
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 px-4 py-3">
                  <p className="text-[10px] text-slate-400">
                    System notices will appear here.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="h-8 w-px bg-slate-200" />

          {/* Profile menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((value) => !value);
                setNotificationsOpen(false);
              }}
              aria-expanded={profileOpen}
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3 sm:pl-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F58A45] to-[#E85C2A] text-xs font-extrabold text-white shadow-md shadow-orange-500/15">
                {user ? initialsOf(user.name) : "…"}
              </div>

              <div className="hidden text-left sm:block">
                <p className="max-w-[140px] truncate text-xs font-bold text-slate-800">
                  {user?.name ?? "Loading..."}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {user ? roleLabel(user.role) : ""}
                </p>
              </div>

              <ChevronDown
                size={14}
                className="hidden text-slate-400 sm:block"
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10">
                <div className="border-b border-slate-100 px-3 py-3">
                  <p className="truncate text-xs font-bold text-slate-900">
                    {user?.name ?? "Loading..."}
                  </p>
                  <p className="mt-1 truncate text-[10px] text-slate-400">
                    {user?.email ?? ""}
                  </p>
                  {user && (
                    <span className="mt-2 inline-flex rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                      {roleLabel(user.role)}
                    </span>
                  )}
                </div>

                <Link
                  href="/admin/settings"
                  onClick={() => setProfileOpen(false)}
                  className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  <UserRound size={16} className="text-slate-400" />
                  Profile & account
                </Link>

                {user?.role === "SUPER_ADMIN" && (
                  <Link
                    href="/admin/team"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                  >
                    <ShieldCheck size={16} className="text-slate-400" />
                    Team & access
                  </Link>
                )}

                {/* <Link
                  href="/admin/help"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  <HelpCircle size={16} className="text-slate-400" />
                  Help & support
                </Link> */}

                <div className="my-1 h-px bg-slate-100" />

                <button
                  type="button"
                  onClick={signOut}
                  disabled={signingOut}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                >
                  <LogOut size={16} />
                  {signingOut ? "Signing out..." : "Sign out"}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Click outside open menus to dismiss */}
      {(profileOpen || notificationsOpen) && (
        <button
          type="button"
          aria-label="Close open menu"
          onClick={() => {
            setProfileOpen(false);
            setNotificationsOpen(false);
          }}
          className="fixed inset-0 z-20 cursor-default"
        />
      )}
    </>
  );
}
