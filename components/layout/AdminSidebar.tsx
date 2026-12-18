"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  ContactRound,
  MessageSquareText,
  Send,
  FileText,
  ChartNoAxesCombined,
  Settings2,
  ChevronDown,
  ChevronLeft,
  Menu,
  X,
  ShieldCheck,
  LogOut,
  CircleHelp,
  Plus,
  Sparkles,
  WalletCards,
  PanelLeftClose,
  PanelLeftOpen,
  Inbox,
} from "lucide-react";
import Image from "next/image";

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

const sections: NavSection[] = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "CONTACT MANAGEMENT",
    items: [
      { label: "All Contacts", href: "/admin/contacts", icon: ContactRound },
      // { label: "Contact Lists", href: "/admin/contact-lists", icon: Users },
    ],
  },
  {
    title: "WHATSAPP CAMPAIGNS",
    items: [
      { label: "Campaigns", href: "/admin/campaigns", icon: Send },
      // { label: "Create Campaign", href: "/admin/campaigns/create", icon: Plus },
      { label: "Message Templates", href: "/admin/templates", icon: FileText },
      {
        label: "Delivery Reports",
        href: "/admin/reports",
        icon: ChartNoAxesCombined,
      },
      { label: "Inbox", href: "/admin/inbox", icon: Inbox },
    ],
  },
  {
    title: "WORKSPACE",
    items: [
      {
        label: "WhatsApp Account",
        href: "/admin/whatsapp",
        icon: MessageSquareText,
      },
      { label: "Team & Access", href: "/admin/team", icon: ShieldCheck },
      { label: "Settings", href: "/admin/settings", icon: Settings2 },
    ],
  },
];

type AdminSidebarProps = {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
};

export default function AdminSidebar({
  mobileOpen: controlledMobileOpen,
  onMobileClose,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);

  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let stopped = false;
    const load = async () => {
      try {
        const res = await fetch("/api/inbox/unread-count", {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!stopped) setUnread(data.count ?? 0);
      } catch {}
    };
    load();
    const timer = setInterval(load, 30_000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, []);

  const mobileOpen = controlledMobileOpen ?? internalMobileOpen;

  const closeMobile = () => {
    setInternalMobileOpen(false);
    onMobileClose?.();
  };

  return (
    <>
      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setInternalMobileOpen(true)}
        aria-label="Open navigation"
        className="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-lg lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation backdrop"
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex h-dvh flex-col",
          "border-r border-white/[0.07]",
          "bg-[#091528] text-slate-300",
          "shadow-2xl shadow-slate-950/20",
          "transition-[width,transform] duration-300 ease-in-out",
          collapsed ? "w-[88px]" : "w-[280px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        {/* Brand */}
        <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
          <Link
            href="/admin/dashboard"
            className="flex min-w-0 items-center gap-3"
            onClick={closeMobile}
          >
            {!collapsed && (
              <div className="min-w-0">
                <Image
                  src="/images/logo.png"
                  alt="Aarya Logo"
                  width={120}
                  height={30}
                  className="h-auto w-[80%]"
                />
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) closeMobile();
              else setCollapsed((value) => !value);
            }}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/[0.07] hover:text-white lg:flex"
          >
            {collapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={17} />
            )}
          </button>

          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close navigation"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Account status */}
        {/* {!collapsed && (
          <div className="px-4 pt-5">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                  <MessageSquareText size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white">
                    WhatsApp Business
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    API connection status
                  </p>
                </div>

                <span
                  className="h-2 w-2 rounded-full bg-amber-400"
                  title="Connection status not configured"
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3">
                <span className="text-[10px] text-slate-500">
                  Account connection
                </span>
                <span className="rounded-md bg-amber-400/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-amber-300">
                  Setup needed
                </span>
              </div>
            </div>
          </div>
        )} */}

        {/* Navigation */}
        <nav
          aria-label="Admin navigation"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4 pt-5"
        >
          {sections.map((section) => (
            <div key={section.title} className="mb-6">
              {!collapsed && (
                <p className="mb-2 px-3 text-[9px] font-bold tracking-[0.18em] text-slate-600">
                  {section.title}
                </p>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/admin/dashboard" &&
                      item.href !== "/admin" &&
                      pathname.startsWith(`${item.href}/`));

                  const Icon = item.icon;
                  const badge =
                    item.href === "/admin/inbox" && unread > 0
                      ? String(unread)
                      : item.badge;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobile}
                      title={collapsed ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={[
                        "group relative flex min-h-[45px] items-center gap-3 rounded-xl px-3 text-[12px] font-medium",
                        "transition-all duration-200",
                        active
                          ? "bg-gradient-to-r from-blue-600/25 to-blue-500/[0.07] text-white"
                          : "text-slate-400 hover:bg-white/[0.045] hover:text-white",
                        collapsed ? "justify-center px-0" : "",
                      ].join(" ")}
                    >
                      {active && (
                        <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-blue-400" />
                      )}

                      <span
                        className={[
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                          active
                            ? "bg-blue-500/20 text-blue-300"
                            : "text-slate-500 group-hover:bg-white/[0.05] group-hover:text-slate-200",
                        ].join(" ")}
                      >
                        <Icon size={17} strokeWidth={1.8} />
                      </span>

                      {!collapsed && (
                        <>
                          <span className="min-w-0 flex-1">{item.label}</span>

                          {badge && (
                            <span className="rounded-md bg-blue-500/15 px-2 py-0.5 text-[9px] font-bold text-blue-300">
                              {badge}
                            </span>
                          )}

                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                          )}
                        </>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom actions */}
        {/* <div className="shrink-0 border-t border-white/[0.07] p-3">
          {!collapsed && (
            <div className="mb-3 rounded-xl bg-gradient-to-br from-blue-600/15 to-indigo-500/[0.04] p-3">
              <div className="flex items-center gap-2">
                <Sparkles size={15} className="text-orange-400" />
                <p className="text-[11px] font-semibold text-white">
                  Campaign workspace
                </p>
              </div>
              <p className="mt-2 text-[10px] leading-5 text-slate-500">
                Organise contacts and manage approved WhatsApp templates.
              </p>
            </div>
          )}

          <Link
            href="/admin/help"
            onClick={closeMobile}
            title={collapsed ? "Help & support" : undefined}
            className={[
              "flex h-10 items-center gap-3 rounded-xl px-3 text-xs text-slate-400 transition hover:bg-white/[0.05] hover:text-white",
              collapsed ? "justify-center px-0" : "",
            ].join(" ")}
          >
            <CircleHelp size={17} />
            {!collapsed && <span>Help & support</span>}
          </Link>

          <Link
            href="/admin/settings"
            onClick={closeMobile}
            title={collapsed ? "Settings" : undefined}
            className={[
              "flex h-10 items-center gap-3 rounded-xl px-3 text-xs text-slate-400 transition hover:bg-white/[0.05] hover:text-white",
              collapsed ? "justify-center px-0" : "",
            ].join(" ")}
          >
            <Settings2 size={17} />
            {!collapsed && <span>Preferences</span>}
          </Link>

          <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-xs font-extrabold text-white">
              AL
            </div>

            {!collapsed && (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">
                    Aarya Admin
                  </p>
                  <p className="mt-1 truncate text-[10px] text-slate-500">
                    Administrator
                  </p>
                </div>

                <button
                  type="button"
                  title="Sign out (connect authentication)"
                  aria-label="Sign out"
                  onClick={() => {
                    window.location.assign("/admin/login");
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-500/10 hover:text-red-300"
                >
                  <LogOut size={15} />
                </button>
              </>
            )}
          </div>
        </div> */}
      </aside>
    </>
  );
}
