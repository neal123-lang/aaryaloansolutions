"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { site } from "@/lib/site";

const loanLinks = [
  {
    name: "Personal Loan",
    slug: "personal-loan",
  },
  {
    name: "Home Loan",
    slug: "home-loan",
  },
  {
    name: "Loan Against Property",
    slug: "loan-against-property",
  },
  {
    name: "Business Loan",
    slug: "business-loan",
  },
  {
    name: "Working Capital Finance",
    slug: "working-capital-finance",
  },
  {
    name: "New Car Loan",
    slug: "new-car-loan",
  },
  {
    name: "Used Car Loan",
    slug: "used-car-loan",
  },
  {
    name: "Education Loan",
    slug: "education-loan",
  },
  {
    name: "Credit Cards",
    slug: "credit-cards",
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileLoansOpen, setMobileLoansOpen] = useState(false);

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setDesktopDropdownOpen(false);
    setMobileLoansOpen(false);
  };

  const phoneNumber = site.phone.replace(/\s/g, "");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container flex h-[84px] items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="relative z-50 flex shrink-0 items-center"
          onClick={closeAllMenus}
        >
          <Image
            src="/images/logo.png"
            alt="Aarya Loans Solution"
            width={100}
            height={55}
            priority
            className="h-auto w-[100px] sm:w-[110px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 xl:flex">
          <Link
            href="/"
            className="transition hover:text-[#0b57d0]"
          >
            Home
          </Link>

          {/* Loan Products Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setDesktopDropdownOpen(!desktopDropdownOpen)
              }
              onMouseEnter={() => setDesktopDropdownOpen(true)}
              className="flex items-center gap-1 transition hover:text-[#0b57d0]"
              aria-expanded={desktopDropdownOpen}
              aria-haspopup="true"
            >
              Loan Products

              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  desktopDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {desktopDropdownOpen && (
              <div
                className="absolute left-0 top-full z-50 mt-3 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl"
                onMouseLeave={() =>
                  setDesktopDropdownOpen(false)
                }
              >
                <Link
                  href="/loan-products"
                  onClick={closeAllMenus}
                  className="mb-2 block rounded-xl border-b border-slate-100 px-3 py-3 text-sm font-bold text-[#081c35] transition hover:bg-slate-50"
                >
                  View All Loan Products
                </Link>

                <div className="max-h-[420px] overflow-y-auto">
                  {loanLinks.map((loan) => (
                    <Link
                      key={loan.slug}
                      href={`/loan-products/${loan.slug}`}
                      onClick={closeAllMenus}
                      className="block rounded-xl px-3 py-2.5 text-sm transition hover:bg-blue-50 hover:text-[#0b57d0]"
                    >
                      {loan.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/partner-network"
            className="transition hover:text-[#0b57d0]"
          >
            Partner Network
          </Link>

          <Link
            href="/eligibility"
            className="transition hover:text-[#0b57d0]"
          >
            Eligibility
          </Link>

          <Link
            href="/resources"
            className="transition hover:text-[#0b57d0]"
          >
            Resources
          </Link>

          <Link
            href="/about-us"
            className="transition hover:text-[#0b57d0]"
          >
            About
          </Link>
        </nav>

        {/* Desktop Contact + CTA */}
        <div className="hidden items-center gap-4 xl:flex">
          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-2 whitespace-nowrap text-sm font-bold text-[#081c35]"
          >
            <Phone size={16} className="text-[#0b57d0]" />
            {site.phone}
          </a>

          <Link
            href="/eligibility"
            className="whitespace-nowrap rounded-xl bg-[#0b57d0] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0847ac]"
          >
            Check Eligibility
          </Link>
        </div>

        {/* Mobile Contact + Hamburger */}
        <div className="flex items-center gap-2 xl:hidden">
          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-bold text-[#081c35] transition hover:bg-slate-100 sm:text-sm"
            aria-label={`Call us at ${site.phone}`}
          >
            <Phone
              size={18}
              className="shrink-0 text-[#0b57d0]"
            />

            <span className="inline">
              {site.phone}
            </span>
          </a>

          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen(!mobileMenuOpen)
            }
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#081c35] transition hover:bg-slate-50"
            aria-label={
              mobileMenuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 xl:hidden ${
          mobileMenuOpen
            ? "max-h-[850px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="container py-5">
          <nav className="flex flex-col gap-1 text-sm font-semibold text-[#081c35]">
            <Link
              href="/"
              onClick={closeAllMenus}
              className="rounded-xl px-4 py-3 transition hover:bg-slate-50"
            >
              Home
            </Link>

            {/* Mobile Loan Products Accordion */}
            <div className="rounded-xl">
              <button
                type="button"
                onClick={() =>
                  setMobileLoansOpen(!mobileLoansOpen)
                }
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition hover:bg-slate-50"
                aria-expanded={mobileLoansOpen}
              >
                <span>Loan Products</span>

                {mobileLoansOpen ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  mobileLoansOpen
                    ? "max-h-[700px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="ml-4 border-l border-slate-200 py-2">
                  <Link
                    href="/loan-products"
                    onClick={closeAllMenus}
                    className="block px-4 py-2.5 text-[#0b57d0]"
                  >
                    View All Products
                  </Link>

                  {loanLinks.map((loan) => (
                    <Link
                      key={loan.slug}
                      href={`/loan-products/${loan.slug}`}
                      onClick={closeAllMenus}
                      className="block px-4 py-2.5 text-slate-600 transition hover:text-[#0b57d0]"
                    >
                      {loan.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/partner-network"
              onClick={closeAllMenus}
              className="rounded-xl px-4 py-3 transition hover:bg-slate-50"
            >
              Partner Network
            </Link>

            <Link
              href="/eligibility"
              onClick={closeAllMenus}
              className="rounded-xl px-4 py-3 transition hover:bg-slate-50"
            >
              Eligibility
            </Link>

            <Link
              href="/resources"
              onClick={closeAllMenus}
              className="rounded-xl px-4 py-3 transition hover:bg-slate-50"
            >
              Resources
            </Link>

            <Link
              href="/about-us"
              onClick={closeAllMenus}
              className="rounded-xl px-4 py-3 transition hover:bg-slate-50"
            >
              About Us
            </Link>

            <Link
              href="/contact-us"
              onClick={closeAllMenus}
              className="rounded-xl px-4 py-3 transition hover:bg-slate-50"
            >
              Contact Us
            </Link>

            {/* Mobile CTA */}
            <Link
              href="/eligibility"
              onClick={closeAllMenus}
              className="mt-3 rounded-xl bg-[#0b57d0] px-5 py-3.5 text-center font-bold text-white transition hover:bg-[#0847ac]"
            >
              Check Your Eligibility
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}