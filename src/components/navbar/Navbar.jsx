'use client';
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { internalRoutes } from "../../utils/internalRoutes";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const collections = [
  {
    label: "Welcoming Life",
    path: "/celebrations/welcoming-life",
    occasions: [
      { name: "Baby Showers",             path: "/baby-showers" },
      { name: "Naming Ceremonies",        path: "/naming-ceremonies" },
      { name: "Annaprashan",              path: "/annaprashan-first-feeding" },
    ],
  },
  {
    label: "Growing Together",
    path: "/celebrations/growing-together",
    occasions: [
      { name: "First Birthdays",          path: "/first-birthdays" },
      { name: "Kids' Birthdays",          path: "/kids-birthdays" },
      { name: "Milestone Birthdays",      path: "/milestone-birthdays" },
      { name: "Adult Birthdays",          path: "/adult-birthdays" },
    ],
  },
  {
    label: "Faith & Traditions",
    path: "/celebrations/faith-traditions",
    occasions: [
      { name: "Baptisms",                 path: "/baptisms" },
      { name: "Holy Communion",           path: "/holy-communion" },
      { name: "Half Saree Ceremonies",    path: "/half-saree-ceremonies" },
      { name: "Cultural Milestones",      path: "/cultural-milestones" },
    ],
  },
  {
    label: "New Chapters",
    path: "/celebrations/new-chapters",
    occasions: [
      { name: "Housewarmings",            path: "/housewarmings" },
      { name: "Engagements",              path: "/engagements" },
      { name: "New Beginnings",           path: "/new-beginnings" },
    ],
  },
  {
    label: "Forever Moments",
    path: "/celebrations/forever-moments",
    occasions: [
      { name: "Weddings",                 path: "/weddings" },
      { name: "Wedding Anniversaries",    path: "/wedding-anniversaries" },
      { name: "Vow Renewals",             path: "/vow-renewals" },
    ],
  },
];

const allCelebrationPaths = collections.flatMap((c) => [c.path, ...c.occasions.map((o) => o.path)]);

function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(null);
  const closeTimer = useRef(null);

  const handleMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 120);
  };

  const toggleMenu = () => {
    if (!isOpen) setMenuVisible(true);
    setIsOpen((prev) => !prev);
  };

  const handleAnimationComplete = () => {
    if (!isOpen) setMenuVisible(false);
  };

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
    setMobileDropdownOpen(false);
    setMobileCatOpen(null);
  }, [pathname]);

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const isCelebrationActive = allCelebrationPaths.includes(pathname);

  const navLinks = [
    { name: "Our World", path: internalRoutes.ourWorld },
    { name: "Our Work",  path: internalRoutes.ourWork },
    { name: "Our Story", path: internalRoutes.ourStory },
    { name: "Journal",   path: internalRoutes.journal },
  ];

  return (
    <nav
      className="bg-[var(--eev-ivory)] w-full z-50 border-b border-[var(--eev-line)] relative"
      style={{ position: "sticky", top: 0 }}
    >
      {/* Announcement bar */}
      <div className="bg-[var(--eev-forest)] text-center py-2 px-4">
        <Link
          href="/booking-form"
          className="text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)]/80 hover:text-[var(--eev-ivory)] transition-colors"
        >
          Celebrations for life's most meaningful moments &nbsp;·&nbsp; Plan with Eevagga →
        </Link>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-[4.5rem] flex items-center justify-between gap-6">

        {/* ── Logo ── */}
        <Link href={internalRoutes.home} className="leading-none shrink-0">
          <span className="block text-[17px] tracking-[0.28em] text-[var(--eev-ink)]" style={serif}>
            EEVAGGA
          </span>
          <span className="mt-1 hidden text-[9px] uppercase tracking-[0.18em] text-[var(--eev-muted)] sm:block">
            A celebration brand you can trust
          </span>
        </Link>

        {/* ── Desktop Nav ── */}
        <div className="hidden md:flex items-center gap-8">

          {/* Celebrations mega-menu */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`eev-ul flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] transition-colors ${
                isCelebrationActive
                  ? "text-[var(--eev-forest)]"
                  : "text-[var(--eev-ink)] hover:text-[var(--eev-forest)]"
              }`}
            >
              Celebrations
              <FaChevronDown
                className={`text-[9px] transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.14 }}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="fixed left-0 right-0 z-50"
                  style={{ top: "72px" }}
                >
                  <div className="max-w-[1200px] mx-auto px-5 md:px-8">
                    <div className="border border-[var(--eev-line)] bg-[var(--eev-ivory)] shadow-xl overflow-hidden">

                      {/* 5-collection grid */}
                      <div className="grid grid-cols-5 divide-x divide-[var(--eev-line)]">
                        {collections.map((col) => (
                          <div key={col.label} className="py-6 px-5">
                            {/* Collection heading links to its collection page */}
                            <Link
                              href={col.path}
                              className="block mb-4 pb-3 border-b border-[var(--eev-line)] text-[10px] uppercase tracking-[0.18em] text-[var(--eev-forest)] hover:text-[var(--eev-gold)] transition-colors"
                            >
                              {col.label}
                            </Link>
                            <ul className="space-y-1">
                              {col.occasions.map((occ) => {
                                const isActive = pathname === occ.path;
                                return (
                                  <li key={occ.path}>
                                    <Link
                                      href={occ.path}
                                      className={`block text-[12.5px] leading-snug py-1 transition-colors duration-150 ${
                                        isActive
                                          ? "text-[var(--eev-forest)] font-medium"
                                          : "text-[var(--eev-stone)] hover:text-[var(--eev-ink)]"
                                      }`}
                                    >
                                      {occ.name}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="border-t border-[var(--eev-line)] bg-[var(--eev-champagne)] px-6 py-3 flex items-center justify-between">
                        <span className="text-[11px] text-[var(--eev-stone)]">End-to-end celebration planning · Bengaluru</span>
                        <Link
                          href={internalRoutes.celebrations}
                          className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-forest)] hover:opacity-70 transition-opacity"
                        >
                          View all occasions →
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`eev-ul text-[12px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-[var(--eev-forest)]"
                    : "text-[var(--eev-ink)] hover:text-[var(--eev-forest)]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* ── CTA + Mobile toggle ── */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/booking-form"
            className="eev-shimmer hidden md:inline-flex items-center gap-2 bg-[var(--eev-forest)] px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] transition hover:opacity-90"
          >
            Plan your celebration <span className="eev-arrow" aria-hidden="true">→</span>
          </Link>

          <button
            className="md:hidden text-[var(--eev-ink)] focus:outline-none"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* ── Mobile slide-over ── */}
      <AnimatePresence>
        {menuVisible && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-[var(--eev-ink)]/40 z-40"
              onClick={toggleMenu}
              style={{ pointerEvents: isOpen ? "auto" : "none" }}
            />

            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : "100%" }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onAnimationComplete={handleAnimationComplete}
              className="md:hidden fixed top-0 right-0 h-full w-[88vw] max-w-sm bg-[var(--eev-ivory)] shadow-2xl z-50 flex flex-col"
            >
              {/* Mobile header */}
              <div className="h-[4.5rem] px-5 flex items-center justify-between border-b border-[var(--eev-line)]">
                <span className="text-[16px] tracking-[0.28em] text-[var(--eev-ink)]" style={serif}>EEVAGGA</span>
                <button onClick={toggleMenu} className="text-[var(--eev-muted)] hover:text-[var(--eev-ink)]">
                  <FaTimes size={20} />
                </button>
              </div>

              {/* Scrollable content */}
              <div className="flex-grow overflow-y-auto py-6 px-5">
                <div className="flex flex-col gap-1">

                  {/* Standard links */}
                  <Link
                    href={internalRoutes.home}
                    className={`text-[13px] uppercase tracking-[0.14em] py-3 border-b border-[var(--eev-line)] ${
                      pathname === internalRoutes.home ? "text-[var(--eev-forest)]" : "text-[var(--eev-ink)]"
                    }`}
                    onClick={toggleMenu}
                  >
                    Home
                  </Link>

                  {/* Celebrations accordion */}
                  <div className="border-b border-[var(--eev-line)]">
                    <button
                      onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                      className={`flex items-center justify-between w-full text-[13px] uppercase tracking-[0.14em] py-3 ${
                        isCelebrationActive ? "text-[var(--eev-forest)]" : "text-[var(--eev-ink)]"
                      }`}
                    >
                      Celebrations
                      <FaChevronDown
                        className={`text-[10px] text-[var(--eev-muted)] transition-transform duration-200 ${
                          mobileDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {mobileDropdownOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden pb-3"
                        >
                          {collections.map((col) => (
                            <div key={col.label} className="mt-2">
                              <button
                                onClick={() => setMobileCatOpen(mobileCatOpen === col.label ? null : col.label)}
                                className="flex items-center justify-between w-full py-2 px-3 hover:bg-[var(--eev-champagne)] transition-colors"
                              >
                                <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-forest)]">
                                  {col.label}
                                </span>
                                <FaChevronDown
                                  className={`text-[9px] text-[var(--eev-stone)] transition-transform duration-200 ${
                                    mobileCatOpen === col.label ? "rotate-180" : ""
                                  }`}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {mobileCatOpen === col.label && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.18 }}
                                    className="overflow-hidden pl-4 pr-2 pb-1"
                                  >
                                    {col.occasions.map((occ) => {
                                      const isSubActive = pathname === occ.path;
                                      return (
                                        <Link
                                          key={occ.path}
                                          href={occ.path}
                                          className={`block text-[13px] py-2 px-2 transition-colors ${
                                            isSubActive
                                              ? "text-[var(--eev-forest)] font-medium"
                                              : "text-[var(--eev-stone)] hover:text-[var(--eev-ink)]"
                                          }`}
                                          onClick={toggleMenu}
                                        >
                                          {occ.name}
                                        </Link>
                                      );
                                    })}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.path}
                      className={`text-[13px] uppercase tracking-[0.14em] py-3 border-b border-[var(--eev-line)] ${
                        pathname === link.path ? "text-[var(--eev-forest)]" : "text-[var(--eev-ink)]"
                      }`}
                      onClick={toggleMenu}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/booking-form"
                  className="mt-8 flex items-center justify-center gap-2 bg-[var(--eev-forest)] px-6 py-4 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)]"
                  onClick={toggleMenu}
                >
                  Plan your celebration →
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
