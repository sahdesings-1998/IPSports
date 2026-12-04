"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV_LINKS } from "@/data/ipsports";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

export default function Navbar() {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  const menuItems = [{ label: "Home", href: "/" }, ...NAV_LINKS];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="w-full max-w-[1680px] mx-auto px-3 sm:px-6 md:px-10 xl:px-16 pt-3 sm:pt-4 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left Pill Container: Live Dot + Logo */}
        <Link
          href="/"
          className={`pointer-events-auto inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 group shrink-0 ${
            scrolled
              ? "bg-[#111111]/95 border-white/15 shadow-lg backdrop-blur-md"
              : "bg-[#111111]/85 border-white/15 shadow-md backdrop-blur-md"
          }`}
        >
          <span
            className="w-2 h-2 rounded-full bg-[#D7A67E] animate-pulse shrink-0"
            title="UK Manufacturing Active"
          />
          <img
            src="/images/ip-logo-white.png"
            alt="IPSPORTS"
            className="h-5 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Center Pill Container: Icon Badge + Menu Items */}
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto hidden md:flex items-center gap-1 lg:gap-2 px-2.5 py-1.5 rounded-lg border transition-all duration-300 ${
            scrolled
              ? "bg-[#111111]/95 border-white/15 shadow-lg backdrop-blur-md"
              : "bg-[#111111]/85 border-white/15 shadow-md backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            aria-label="IPSPORTS Home"
            className="w-8 h-8 rounded-lg bg-[#050505] border border-white/10 flex items-center justify-center p-1.5 mr-1 shrink-0 hover:border-[#D7A67E]/60 transition-colors"
          >
            <img
              src="/images/ip-icon.png"
              alt=""
              className="w-full h-full object-contain"
            />
          </Link>

          {menuItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  (item.children && pathname.startsWith(item.href));

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    className={`flex items-center gap-1 px-2.5 lg:px-3.5 py-1.5 rounded-lg text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "bg-white/10 text-[#D7A67E]"
                        : "text-white/90 hover:text-[#D7A67E] hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-2.5 w-52">
                      <div className="bg-[#111111]/95 backdrop-blur-md border border-white/15 rounded-lg py-1.5 shadow-2xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-200 ${
                              pathname === sub.href
                                ? "text-[#D7A67E] bg-white/5"
                                : "text-white/85 hover:text-[#D7A67E] hover:bg-white/5"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`px-2.5 lg:px-3.5 py-1.5 rounded-lg text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-white/10 text-[#D7A67E]"
                    : "text-white/90 hover:text-[#D7A67E] hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Pill Container: Enquire CTA + Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-[#e5bc9a] active:scale-95 cursor-pointer"
          >
            Enquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 rounded-lg bg-[#111111]/90 border border-white/15 text-white hover:text-[#D7A67E] backdrop-blur-md shadow-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-4 sm:mx-6 mt-2.5 rounded-lg bg-[#111111]/98 backdrop-blur-xl border border-white/15 p-5 space-y-3 shadow-2xl">
          {menuItems.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <div key={item.label} className="space-y-1.5">
                <Link
                  href={item.href}
                  className={`block px-3 py-2 rounded-lg text-sm uppercase tracking-[0.16em] font-bold transition-colors ${
                    isActive
                      ? "bg-white/10 text-[#D7A67E]"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-1 border-l border-white/10 ml-3">
                    {item.children
                      .filter((c) => c.href !== "/services")
                      .map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`block px-2.5 py-1.5 rounded-lg text-xs uppercase tracking-[0.15em] ${
                            pathname === sub.href
                              ? "text-[#D7A67E] bg-white/5"
                              : "text-white/70 hover:text-white"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEnquiry();
              }}
              className="block w-full text-center px-5 py-3 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold cursor-pointer"
            >
              Enquire
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
