import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import { site } from "@/lib/site";

export function Footer() {
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/168r722tnd/",
      icon: Facebook,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/aaryaloans_solution?igsh=eWlid3U2N2EyZmZ4",
      icon: Instagram,
    },
    {
      name: "LinkedIn",
      href: "#",
      icon: Linkedin,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@aaryaloans",
      icon: Youtube,
    },
  ];

  return (
    <footer className="bg-[#071526] pt-16 text-slate-300">
      <div className="container grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Company / Logo */}
        <div>
          <Link
            href="/"
            className="inline-flex leading-tight"
            aria-label="Aarya Loans Solution Home"
          >
            <Image
              src="/images/logo.png"
              alt="Aarya Loans Solution"
              width={120}
              height={60}
              className="h-auto w-[120px]"
            />
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
            PAN-India loan and financial solutions for salaried individuals,
            self-employed professionals, business owners and companies.
          </p>

          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
            GST Number : 27AAVCA8054E1ZB
          </p>

          {/* Social Media */}
          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold text-white">
              Follow Us
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Aarya Loans Solution on ${social.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#0b57d0] hover:bg-[#0b57d0] hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Loan Products */}
        <div>
          <h4 className="font-bold text-white">Loan Products</h4>

          <div className="mt-4 grid gap-3 text-sm">
            <Link
              href="/loan-products/personal-loan"
              className="transition hover:text-white"
            >
              Personal Loan
            </Link>

            <Link
              href="/loan-products/home-loan"
              className="transition hover:text-white"
            >
              Home Loan
            </Link>

            <Link
              href="/loan-products/business-loan"
              className="transition hover:text-white"
            >
              Business Loan
            </Link>

            <Link
              href="/loan-products/loan-against-property"
              className="transition hover:text-white"
            >
              Loan Against Property
            </Link>

            <Link
              href="/loan-products/working-capital-finance"
              className="transition hover:text-white"
            >
              Working Capital Finance
            </Link>

            <Link
              href="/loan-products/new-car-loan"
              className="transition hover:text-white"
            >
              New Car Loan
            </Link>

            <Link
              href="/loan-products/education-loan"
              className="transition hover:text-white"
            >
              Education Loan
            </Link>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-bold text-white">Quick Links</h4>

          <div className="mt-4 grid gap-3 text-sm">
            <Link
              href="/about-us"
              className="transition hover:text-white"
            >
              About Us
            </Link>

            <Link
              href="/eligibility"
              className="transition hover:text-white"
            >
              Check Eligibility
            </Link>

            <Link
              href="/emi-calculator"
              className="transition hover:text-white"
            >
              EMI Calculator
            </Link>

            <Link
              href="/faq"
              className="transition hover:text-white"
            >
              Frequently Asked Questions
            </Link>

            <Link
              href="/partner-network"
              className="transition hover:text-white"
            >
              Partner Network
            </Link>

            <Link
              href="/resources"
              className="transition hover:text-white"
            >
              Resources
            </Link>

            <Link
              href="/contact-us"
              className="transition hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="font-bold text-white">Contact Us</h4>

          <div className="mt-5 grid gap-5 text-sm">
            {/* Phone */}
            <a
              href={`tel:+91 8976604177`}
              className="flex items-start gap-3 transition hover:text-white"
            >
              <Phone
                size={18}
                className="mt-0.5 shrink-0 text-[#f1592c]"
              />

              <div>
                <p className="font-medium text-white">Call Us</p>
                <p className="mt-1 text-slate-300">
                  +91 8976604177, +91 7738779918
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${site.email}`}
              className="flex items-start gap-3 transition hover:text-white"
            >
              <Mail
                size={18}
                className="mt-0.5 shrink-0 text-[#f1592c]"
              />

              <div>
                <p className="font-medium text-white">Email Us</p>
                <p className="mt-1 break-all text-slate-300">
                  {site.email}
                </p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                className="mt-0.5 shrink-0 text-[#f1592c]"
              />

              <div>
                <p className="font-medium text-white">Our Location</p>

                <address className="mt-1 not-italic leading-6 text-slate-300">
                  
                  402 D, A-Wing Sumit Samarth, Arcade Tatya Tope Nagar Goregaon (W), Mumbai, Mumbai City, Maharashtra, India, 400104
                </address>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="container mt-14 border-t border-white/10 py-6">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <p className="max-w-4xl text-xs leading-6 text-slate-300">
            Loan approval, interest rate, loan amount, tenure and applicable
            charges are subject to the respective lender&apos;s eligibility
            criteria, credit policy, documentation, verification and final
            sanction. Aarya Loans Solution Pvt. Ltd. does not guarantee loan
            approval or disbursement.
          </p>

          <p className="whitespace-nowrap text-xs text-slate-300">
            © {new Date().getFullYear()} Aarya Loans Solution Pvt. Ltd.
          </p>
        </div>

        {/* Legal Links */}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/5 pt-5 text-xs text-slate-300">
          <Link
            href="/privacy-policy"
            className="transition hover:text-white"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms-and-conditions"
            className="transition hover:text-white"
          >
            Terms & Conditions
          </Link>

          <Link
            href="/disclaimer"
            className="transition hover:text-white"
          >
            Disclaimer
          </Link>

          <Link
            href="/grievance-redressal"
            className="transition hover:text-white"
          >
            Grievance Redressal
          </Link>
        </div>
      </div>
    </footer>
  );
}