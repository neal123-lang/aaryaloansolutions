"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCheck,
  Inbox as InboxIcon,
  LoaderCircle,
  Search,
} from "lucide-react";
import { api } from "@/lib/api-client";

type Conversation = {
  id: number;
  phone: string;
  name: string | null;
  loanSegment: string | null;
  lastMessageAt: string;
  lastMessagePreview: string | null;
  unreadCount: number;
};

type Message = {
  id: number;
  direction: "INBOUND" | "OUTBOUND";
  type: string;
  body: string | null;
  status: string;
  sentAt: string;
};

const TZ = "Asia/Kolkata";
const timeFmt = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: TZ,
});
const dayFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: TZ,
});
const shortDayFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: TZ,
});

const dayOf = (iso: string) => dayFmt.format(new Date(iso));
const listTime = (iso: string) =>
  dayOf(iso) === dayFmt.format(new Date())
    ? timeFmt.format(new Date(iso))
    : shortDayFmt.format(new Date(iso));

const displayName = (c: { name: string | null; phone: string }) =>
  c.name || `+${c.phone}`;
const initials = (c: { name: string | null; phone: string }) =>
  c.name
    ? c.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("")
    : "#";

function Ticks({ status }: { status: string }) {
  if (status === "FAILED")
    return <AlertCircle size={12} className="text-red-300" />;
  if (status === "READ")
    return <CheckCheck size={13} className="text-sky-300" />;
  if (status === "DELIVERED") return <CheckCheck size={13} />;
  return <Check size={13} />;
}

export default function InboxPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [search, setSearch] = useState("");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [active, setActive] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingChat, setLoadingChat] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const loadList = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (unreadOnly) params.set("unread", "1");
      const data = await api<{ conversations: Conversation[] }>(
        `/api/inbox/conversations?${params.toString()}`,
      );
      setConversations(data.conversations);
      setError("");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not load conversations.",
      );
    } finally {
      setLoadingList(false);
    }
  }, [search, unreadOnly]);

  // Load when filters change (debounced) and refresh every 10 seconds.
  useEffect(() => {
    const t = setTimeout(loadList, 300);
    return () => clearTimeout(t);
  }, [loadList]);

  useEffect(() => {
    const t = setInterval(loadList, 10_000);
    return () => clearInterval(t);
  }, [loadList]);

  const loadChat = useCallback(async (id: number, silent = false) => {
    if (!silent) setLoadingChat(true);
    try {
      const data = await api<{
        conversation: Conversation;
        messages: Message[];
      }>(`/api/inbox/conversations/${id}`);
      setActive(data.conversation);
      setMessages(data.messages);
    } catch (e) {
      if (!silent)
        setError(e instanceof Error ? e.message : "Could not load chat.");
    } finally {
      if (!silent) setLoadingChat(false);
    }
  }, []);

  // Open chat + keep it fresh while open.
  useEffect(() => {
    if (activeId === null) return;
    setMessages([]);
    loadChat(activeId);
    const t = setInterval(() => loadChat(activeId, true), 8_000);
    return () => clearInterval(t);
  }, [activeId, loadChat]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeId]);

  const openChat = (c: Conversation) => {
    setActiveId(c.id);
    setActive(c);
    setConversations((prev) =>
      prev.map((x) => (x.id === c.id ? { ...x, unreadCount: 0 } : x)),
    );
  };

  return (
    <div className="flex h-[calc(100dvh-9rem)] min-h-[520px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
      {/* ---------------- Conversation list ---------------- */}
      <aside
        className={[
          "w-full flex-col border-r border-slate-200/80 md:flex md:w-[360px] md:shrink-0",
          activeId !== null ? "hidden" : "flex",
        ].join(" ")}
      >
        <div className="space-y-3 border-b border-slate-200/80 p-4">
          <h1 className="text-sm font-bold text-slate-900">Inbox</h1>

          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or phone…"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none focus:border-blue-400 focus:bg-white"
            />
          </div>

          <div className="flex gap-2">
            {[
              { label: "All", value: false },
              { label: "Unread", value: true },
            ].map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setUnreadOnly(tab.value)}
                className={[
                  "rounded-lg px-3 py-1.5 text-[11px] font-semibold transition",
                  unreadOnly === tab.value
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                ].join(" ")}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {error && (
            <p className="m-4 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-[11px] text-red-700">
              {error}
            </p>
          )}

          {loadingList ? (
            <div className="flex justify-center py-12 text-slate-400">
              <LoaderCircle size={20} className="animate-spin" />
            </div>
          ) : conversations.length === 0 ? (
            <div className="px-6 py-16 text-center text-xs text-slate-500">
              <InboxIcon size={28} className="mx-auto mb-3 text-slate-300" />
              No replies yet. Messages customers send to your WhatsApp number
              will appear here.
            </div>
          ) : (
            conversations.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => openChat(c)}
                className={[
                  "flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left transition hover:bg-slate-50",
                  activeId === c.id ? "bg-blue-50/60" : "",
                ].join(" ")}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                  {initials(c)}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-semibold text-slate-900">
                      {displayName(c)}
                    </span>
                    <span className="shrink-0 text-[10px] text-slate-400">
                      {listTime(c.lastMessageAt)}
                    </span>
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] text-slate-500">
                      {c.lastMessagePreview}
                    </span>
                    {c.unreadCount > 0 && (
                      <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[10px] font-bold text-white">
                        {c.unreadCount}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            ))
          )}
        </div>
      </aside>

      {/* ---------------- Chat ---------------- */}
      <section
        className={[
          "min-w-0 flex-1 flex-col",
          activeId === null ? "hidden md:flex" : "flex",
        ].join(" ")}
      >
        {activeId === null || !active ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center text-xs text-slate-400">
            <InboxIcon size={34} className="mb-3 text-slate-300" />
            Select a conversation to view the chat
          </div>
        ) : (
          <>
            <header className="flex items-center gap-3 border-b border-slate-200/80 px-4 py-3">
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Back to conversations"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 md:hidden"
              >
                <ArrowLeft size={18} />
              </button>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                {initials(active)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {displayName(active)}
                </p>
                <p className="text-[11px] text-slate-500">
                  +{active.phone}
                  {active.loanSegment
                    ? ` · ${active.loanSegment.replaceAll("_", " ").toLowerCase()}`
                    : ""}
                </p>
              </div>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto bg-[#F5F7FB] p-4">
              {loadingChat && messages.length === 0 ? (
                <div className="flex justify-center py-12 text-slate-400">
                  <LoaderCircle size={20} className="animate-spin" />
                </div>
              ) : (
                messages.map((m, i) => {
                  const out = m.direction === "OUTBOUND";
                  const showDay =
                    i === 0 ||
                    dayOf(m.sentAt) !== dayOf(messages[i - 1].sentAt);

                  return (
                    <div key={m.id}>
                      {showDay && (
                        <div className="my-3 text-center">
                          <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-slate-500 shadow-sm">
                            {dayOf(m.sentAt)}
                          </span>
                        </div>
                      )}

                      <div
                        className={`mb-2 flex ${out ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={[
                            "max-w-[80%] rounded-2xl px-3.5 py-2 text-[13px] leading-5 shadow-sm",
                            out
                              ? "rounded-br-md bg-blue-600 text-white"
                              : "rounded-bl-md bg-white text-slate-800",
                          ].join(" ")}
                        >
                          {m.type === "template" && (
                            <p className="mb-1 text-[9px] font-bold uppercase tracking-wide opacity-70">
                              Campaign template
                            </p>
                          )}
                          <p className="whitespace-pre-wrap break-words">
                            {m.body}
                          </p>
                          <p
                            className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                              out ? "text-blue-100" : "text-slate-400"
                            }`}
                          >
                            {timeFmt.format(new Date(m.sentAt))}
                            {out && <Ticks status={m.status} />}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>
          </>
        )}
      </section>
    </div>
  );
}
