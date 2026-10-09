
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  UserRound,
  House,
  Building2,
  BriefcaseBusiness,
  WalletCards,
  CarFront,
  GraduationCap,
  CreditCard,
  Landmark,
} from "lucide-react";

const phoneNumber = "+91 8976604177";
const phoneHref = "+918976604177";

const loanLinks = [
  {
    name: "Personal Loan",
    slug: "personal-loan",
    Icon: UserRound,
  },
  {
    name: "Home Loan",
    slug: "home-loan",
    Icon: House,
  },
  {
    name: "Loan Against Property",
    slug: "loan-against-property",
    Icon: Building2,
  },
  {
    name: "Business Loan",
    slug: "business-loan",
    Icon: BriefcaseBusiness,
  },
  {
    name: "Working Capital Finance",
    slug: "working-capital-finance",
    Icon: WalletCards,
  },
  {
    name: "New Car Loan",
    slug: "new-car-loan",
    Icon: CarFront,
  },
  {
    name: "Used Car Loan",
    slug: "used-car-loan",
    Icon: CarFront,
  },
  {
    name: "Education Loan",
    slug: "education-loan",
    Icon: GraduationCap,
  },
  {
    name: "Credit Cards",
    slug: "credit-cards",
    Icon: CreditCard,
  },
];

const mainLinks = [
  { name: "Partner Network", href: "/partner-network" },
  { name: "Eligibility", href: "/eligibility" },
  { name: "Resources", href: "/resources" },
  { name: "About Us", href: "/about-us" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileLoansOpen, setMobileLoansOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setDesktopDropdownOpen(false);
    setMobileLoansOpen(false);
  };

  // Close the desktop dropdown when clicking outside it.
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopDropdownOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeAllMenus();
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent the page from scrolling behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-[0_4px_24px_rgba(8,28,53,0.035)] backdrop-blur-xl">
      {/* Main navigation bar */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between gap-4 lg:h-[88px]">
          {/* Brand logo */}
          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="Aarya Loans Solution home"
            className="relative z-50 flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
          >
            <Image
              src="/images/logo.png"
              alt="Aarya Loans Solution"
              width={220}
              height={100}
              priority
              className="h-auto w-[100px] object-contain sm:w-[116px] lg:w-[125px]"
            />
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
          >
            <Link
              href="/"
              className="whitespace-nowrap py-3 text-[13px] font-semibold text-[#081c35] transition-colors hover:text-[#0b57d0] focus-visible:text-[#0b57d0]"
            >
              Home
            </Link>

            {/* Loan products dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDesktopDropdownOpen(true)}
              onMouseLeave={() => setDesktopDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdownOpen((open) => !open)
                }
                aria-expanded={desktopDropdownOpen}
                aria-haspopup="true"
                className={`group flex items-center gap-1.5 whitespace-nowrap py-3 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0] ${
                  desktopDropdownOpen
                    ? "text-[#0b57d0]"
                    : "text-slate-700 hover:text-[#0b57d0]"
                }`}
              >
                Loan Products

                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {desktopDropdownOpen && (
                <>
                  {/* Small connector between navigation and menu */}
                  <div className="absolute left-0 top-full h-3 w-full" />

                  <div className="absolute left-1/2 top-full z-50 mt-2 w-[800px] -translate-x-1/3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_70px_rgba(8,28,53,0.16)]">
                    <div className="grid grid-cols-[0.8fr_1.2fr]">
                      {/* Dropdown introduction */}
                      <div className="relative overflow-hidden bg-[#081c35] p-6 text-white">
                        <div
                          aria-hidden="true"
                          className="absolute -right-12 -top-10 h-40 w-40 rounded-full bg-[#0b57d0]/25 blur-2xl"
                        />

                        <div className="relative">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.08]">
                            <Landmark className="h-5 w-5 text-[#ff956e]" />
                          </div>

                          <h3 className="mt-5 text-xl font-bold leading-snug">
                            Find your financial direction.
                          </h3>

                          <p className="mt-3 text-xs leading-6 text-slate-300">
                            Explore available loan and financial product
                            categories based on your requirements.
                          </p>

                          <Link
                            href="/loan-products"
                            onClick={closeAllMenus}
                            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#ff956e]"
                          >
                            View all products
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </div>
                      </div>

                      {/* Product links */}
                      <div className="p-3">
                        <div className="grid grid-cols-2 gap-1">
                          {loanLinks.map(({ name, slug, Icon }) => (
                            <Link
                              key={slug}
                              href={`/loan-products/${slug}`}
                              onClick={closeAllMenus}
                              className="group flex min-h-[66px] items-center gap-2.5 rounded-xl px-2.5 py-3 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0b57d0]"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-600 transition-colors group-hover:bg-white group-hover:text-[#0b57d0]">
                                <Icon className="h-[17px] w-[17px]" />
                              </span>

                              <span className="text-xs font-semibold leading-5 text-slate-700 group-hover:text-[#0b57d0]">
                                {name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-5 py-3">
                      <span className="text-[11px] text-slate-500">
                        Explore financing options with Aarya Loans
                      </span>

                      <Link
                        href="/eligibility"
                        onClick={closeAllMenus}
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#0b57d0] hover:text-[#f1592c]"
                      >
                        Check eligibility
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap py-3 text-[13px] font-semibold text-slate-700 transition-colors hover:text-[#0b57d0] focus-visible:text-[#0b57d0]"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop contact and CTA */}
          <div className="hidden shrink-0 items-center gap-4 2xl:gap-5 xl:flex">
            <a
              href={`tel:${phoneHref}`}
              aria-label={`Call Aarya Loans at ${phoneNumber}`}
              className="group flex items-center gap-2.5 rounded-xl px-2 py-2 transition-colors hover:bg-slate-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-[#0b57d0] transition-colors group-hover:bg-[#0b57d0] group-hover:text-white">
                <Phone className="h-[17px] w-[17px]" />
              </span>

              <span>
                <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                  Talk to our team
                </span>
                <span className="mt-0.5 block whitespace-nowrap text-sm font-bold text-[#081c35]">
                  {phoneNumber}
                </span>
              </span>
            </a>

            <Link
              href="/eligibility"
              className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0b57d0] px-5 py-3 text-sm font-bold text-white shadow-[0_5px_16px_rgba(11,87,208,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0847ac] hover:shadow-[0_8px_22px_rgba(11,87,208,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2"
            >
              Check Eligibility
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Tablet and mobile controls */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <a
              href={`tel:${phoneHref}`}
              aria-label={`Call Aarya Loans at ${phoneNumber}`}
              className="flex h-10 items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 text-xs font-bold text-[#0b57d0] transition-colors hover:bg-blue-100 sm:text-sm"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">Call Us</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                setMobileMenuOpen((open) => !open);
                setMobileLoansOpen(false);
              }}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#081c35] transition-colors hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation backdrop */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeAllMenus}
          className="fixed inset-0 top-[76px] z-40 bg-[#081c35]/35 backdrop-blur-[2px] xl:hidden"
        />
      )}

      {/* Mobile navigation panel */}
      <div
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        className={`absolute left-0 right-0 top-full z-50 border-t border-slate-200 bg-white shadow-[0_25px_55px_rgba(8,28,53,0.15)] transition-all duration-300 xl:hidden ${
          mobileMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain">
          <nav
            aria-label="Mobile main navigation"
            className="container mx-auto px-4 py-4 sm:px-6"
          >
            <Link
              href="/"
              onClick={closeAllMenus}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-[#081c35] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
            >
              Home
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </Link>

            {/* Mobile product accordion */}
            <div className="mt-1 rounded-xl border border-slate-100">
              <button
                type="button"
                onClick={() => setMobileLoansOpen((open) => !open)}
                aria-expanded={mobileLoansOpen}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-semibold text-[#081c35] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0b57d0]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0b57d0]">
                    <Landmark className="h-[18px] w-[18px]" />
                  </span>
                  Loan Products
                </span>

                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                    mobileLoansOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ${
                  mobileLoansOpen
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-slate-100 px-3 py-3">
                    <Link
                      href="/loan-products"
                      onClick={closeAllMenus}
                      tabIndex={mobileMenuOpen && mobileLoansOpen ? 0 : -1}
                      className="mb-2 flex items-center justify-between rounded-lg bg-blue-50 px-3 py-3 text-xs font-bold text-[#0b57d0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
                    >
                      View All Loan Products
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {loanLinks.map(({ name, slug, Icon }) => (
                        <Link
                          key={slug}
                          href={`/loan-products/${slug}`}
                          onClick={closeAllMenus}
                          tabIndex={
                            mobileMenuOpen && mobileLoansOpen ? 0 : -1
                          }
                          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0b57d0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-slate-400" />
                          {name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeAllMenus}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="mt-1 flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-[#081c35] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
              >
                {link.name}
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}

            <Link
              href="/contact-us"
              onClick={closeAllMenus}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="mt-1 flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-[#081c35] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </Link>

            {/* Mobile contact panel */}
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0b57d0] shadow-sm">
                  <Phone className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Speak with our team
                  </p>
                  <a
                    href={`tel:${phoneHref}`}
                    className="mt-1 inline-block text-base font-bold text-[#081c35] hover:text-[#0b57d0]"
                  >
                    {phoneNumber}
                  </a>
                </div>
              </div>

              <Link
                href="/eligibility"
                onClick={closeAllMenus}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0b57d0] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0847ac] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2"
              >
                Check Your Eligibility
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] leading-5 text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                Loan approval remains subject to lender assessment.
              </p>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
