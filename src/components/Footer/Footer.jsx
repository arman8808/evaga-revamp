'use client';
import Link from "next/link";
import { companyDetails } from "../../utils/companyDetails";
import CopyrightYear from "../../utils/CopyrightYear";

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const celebrations = [
  { label: "Baby Showers",         path: "/baby-showers" },
  { label: "First Birthdays",      path: "/first-birthdays" },
  { label: "Kids' Birthdays",      path: "/kids-birthdays" },
  { label: "Milestone Birthdays",  path: "/milestone-birthdays" },
  { label: "Housewarmings",        path: "/housewarmings" },
  { label: "Engagements",          path: "/engagements" },
  { label: "Half Saree Ceremonies",path: "/half-saree-ceremonies" },
  { label: "Weddings",             path: "/weddings" },
  { label: "Anniversaries",        path: "/wedding-anniversaries" },
  { label: "View all occasions →", path: "/celebrations" },
];

const units = [
  { label: "Eevagga Decor Co.",   path: "/decor-co" },
  { label: "Eevagga Feast Co.",   path: "/feast-co" },
  { label: "Eevagga Gift Studio", path: "/gift-studio" },
  { label: "Eevagga Spaces",      path: "/spaces" },
];

const company = [
  { label: "Our Story",        path: "/our-story" },
  { label: "Our World",        path: "/our-world" },
  { label: "Our Work",         path: "/our-work" },
  { label: "The Eevagga Way",  path: "/the-eevagga-way" },
  { label: "Testimonials",      path: "/testimonials" },
  { label: "Blogs",            path: "/blogs" },
  { label: "Press Releases",   path: "/press-releases" },
  { label: "FAQs",             path: "/faqs" },
  { label: "Contact",          path: "/contact" },
  { label: "Careers",          path: "/careers" },
];

const legal = [
  { label: "Privacy Policy",        path: "/privacy-policy" },
  { label: "Terms & Conditions",    path: "/terms-and-condition" },
  { label: "Cancellation & Refund", path: "/cancellation-policy" },
  { label: "Customer Service",      path: "/customer-service" },
  { label: "Feedback Form",         path: "/feedback-form" },
];

const social = [
  { label: "Instagram", href: "https://www.instagram.com/eevaggaofficial?igsh=d3M3NG4yb3lia3Nn&utm_source=qr" },
  { label: "Facebook",  href: "https://www.facebook.com/share/15UhbdRWh8/?mibextid=wwXIfr" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/company/evaga-entertainment" },
  { label: "WhatsApp",  href: "https://whatsapp.com/channel/0029VaWXX585fM5adzGAzC1C" },
  { label: "X / Twitter", href: "https://x.com/eevagga" },
];

function FooterCol({ heading, children }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-ivory)]/50 mb-4">{heading}</p>
      {children}
    </div>
  );
}

function FooterLink({ href, path, children }) {
  const target = href || path;
  const isExternal = !!href;
  return (
    <li>
      <Link
        href={target}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="eev-ul-ivory text-[13.5px] text-[var(--eev-ivory)]/70 transition hover:text-[var(--eev-ivory)]"
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[var(--eev-forest)] text-[var(--eev-ivory)]">

      {/* Main grid */}
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-16 grid gap-10 md:grid-cols-5">

        {/* Brand */}
        <div className="md:col-span-2">
          <p className="text-[18px] tracking-[0.3em]" style={serif}>EEVAGGA</p>
          <p className="mt-1 text-[8.5px] uppercase tracking-[0.22em] text-[var(--eev-ivory)]/50">
            Bengaluru · Celebration Brand
          </p>
          <p className="mt-5 max-w-[20rem] text-[13.5px] leading-[1.75] text-[var(--eev-ivory)]/65">
            Bengaluru's end-to-end celebration company for life's most meaningful moments — design, food, gifting and venues, all under one trusted brand.
          </p>
          <div className="mt-6 space-y-1.5 text-[13.5px] text-[var(--eev-ivory)]/65">
            <p>{companyDetails.address}</p>
            <a href={`tel:${companyDetails.phone}`} className="block hover:text-[var(--eev-ivory)] transition">
              {companyDetails.phone}
            </a>
            <a href={`mailto:${companyDetails.email}`} className="block hover:text-[var(--eev-ivory)] transition">
              {companyDetails.email}
            </a>
          </div>

          {/* Social */}
          <div className="mt-6 flex flex-wrap gap-4">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] uppercase tracking-[0.16em] text-[var(--eev-ivory)]/55 hover:text-[var(--eev-ivory)] transition"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Celebrations */}
        <FooterCol heading="Celebrations">
          <ul className="space-y-2.5">
            {celebrations.map((l) => (
              <FooterLink key={l.label} path={l.path}>{l.label}</FooterLink>
            ))}
          </ul>
        </FooterCol>

        {/* Our Units */}
        <FooterCol heading="Our Units">
          <ul className="space-y-2.5">
            {units.map((l) => (
              <FooterLink key={l.label} path={l.path}>{l.label}</FooterLink>
            ))}
          </ul>
        </FooterCol>

        {/* Company */}
        <FooterCol heading="Company">
          <ul className="space-y-2.5">
            {company.map((l) => (
              <FooterLink key={l.label} path={l.path}>{l.label}</FooterLink>
            ))}
          </ul>
        </FooterCol>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--eev-ivory)]/10">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] text-[var(--eev-ivory)]/45">
            © <CopyrightYear /> {companyDetails.fullName} All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            {legal.map((l) => (
              <Link
                key={l.label}
                href={l.path}
                className="text-[12px] text-[var(--eev-ivory)]/45 hover:text-[var(--eev-ivory)]/80 transition"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
