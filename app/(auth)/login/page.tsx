"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password, rememberMe }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      // Go back to the page the person was trying to open, otherwise the dashboard.
      const next = new URLSearchParams(window.location.search).get("next");
      const target =
        next && next.startsWith("/admin") && !next.startsWith("//")
          ? next
          : "/admin/dashboard";

      window.location.assign(target);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#071326] text-white">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -bottom-48 right-0 h-[550px] w-[550px] rounded-full bg-orange-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:54px_54px]" />
      </div>

      {/* Brand panel */}
      <section className="relative hidden w-[54%] flex-col justify-between border-r border-white/[0.08] px-12 py-10 lg:flex xl:px-20">
        <a href="/" className="relative z-10 flex w-fit items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg">
            <span className="text-2xl font-black text-[#F36B36]">₹</span>
          </div>
          <div>
            <p className="text-xl font-extrabold tracking-tight">
              <span className="text-[#FF7546]">Aarya</span> Loans
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.23em] text-slate-400">
              Administration Portal
            </p>
          </div>
        </a>

        <div className="relative z-10 max-w-xl pb-8">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/[0.08] px-4 py-2 text-xs font-semibold tracking-wide text-blue-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            YOUR BUSINESS. ONE CONTROL CENTRE.
          </div>

          <h1 className="text-5xl font-semibold leading-[1.15] tracking-[-0.045em] xl:text-6xl">
            Smarter campaigns.
            <br />
            <span className="bg-gradient-to-r from-[#FF7045] to-[#FFAD78] bg-clip-text text-transparent">
              Stronger connections.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-400">
            Manage WhatsApp campaigns, organise contacts, and streamline your
            outreach from one secure workspace built for Aarya Loans.
          </p>

          <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
            {[
              {
                number: "01",
                title: "Contact management",
                sub: "Organised lead lists",
              },
              {
                number: "02",
                title: "Campaign workspace",
                sub: "Template-led outreach",
              },
              {
                number: "03",
                title: "Delivery insights",
                sub: "Campaign monitoring",
              },
              {
                number: "04",
                title: "Secure access",
                sub: "Protected admin area",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 transition hover:border-blue-400/30 hover:bg-white/[0.06]"
              >
                <span className="text-xs font-bold tracking-widest text-[#FF8158]">
                  {item.number}
                </span>
                <p className="mt-3 text-sm font-semibold text-slate-100">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-6 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Aarya Loans Solution</span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-emerald-400" />
            Admin workspace
          </span>
        </div>
      </section>

      {/* Login panel */}
      <section className="relative flex min-h-screen w-full items-center justify-center px-5 py-10 sm:px-10 lg:w-[46%]">
        <div className="absolute left-6 top-7 flex items-center gap-3 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl font-black text-[#F36B36]">
            ₹
          </div>
          <span className="text-lg font-extrabold">
            <span className="text-[#FF7546]">Aarya</span> Loans
          </span>
        </div>

        <div className="w-full max-w-[420px]">
          <div className="mb-9">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300 shadow-lg shadow-blue-950/20">
              <LockKeyhole size={25} strokeWidth={1.7} />
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FF8158]">
              ADMINISTRATOR ACCESS
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Welcome back
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Sign in to access your campaign management workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Work email address
              </label>
              <div className="group flex items-center rounded-xl border border-white/10 bg-white/[0.04] transition focus-within:border-blue-400/70 focus-within:ring-4 focus-within:ring-blue-500/10">
                <Mail
                  size={18}
                  className="ml-4 shrink-0 text-slate-500 transition group-focus-within:text-blue-300"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="admin@aaryaloans.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-13 min-w-0 flex-1 bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-slate-600"
                  required
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-slate-300"
                >
                  Password
                </label>
                <span className="text-xs text-slate-500">Protected access</span>
              </div>

              <div className="group flex items-center rounded-xl border border-white/10 bg-white/[0.04] transition focus-within:border-blue-400/70 focus-within:ring-4 focus-within:ring-blue-500/10">
                <LockKeyhole
                  size={18}
                  className="ml-4 shrink-0 text-slate-500 transition group-focus-within:text-blue-300"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-13 min-w-0 flex-1 bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-slate-600"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="mr-3 rounded-lg p-2 text-slate-500 transition hover:bg-white/5 hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-400">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 rounded border-white/20 accent-blue-500"
                />
                Remember me
              </label>

              <span className="text-xs text-slate-500">
                Forgot password? Contact your administrator.
              </span>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-300"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-4 text-sm font-semibold shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-blue-400 hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Signing you in...
                </>
              ) : (
                <>
                  Sign in to dashboard
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          <div className="my-7 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Secure workspace
            </span>
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <ShieldCheck
              size={19}
              className="mt-0.5 shrink-0 text-emerald-400"
            />
            <div>
              <p className="text-xs font-semibold text-slate-300">
                Your access matters
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Only authorised team members should access customer contact
                lists and campaign information.
              </p>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-slate-600">
            Aarya Loans Solution Pvt. Ltd. · Internal use only
          </p>
        </div>
      </section>
    </main>
  );
}
