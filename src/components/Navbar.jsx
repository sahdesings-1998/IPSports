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
        {/* Left Pill Container: IP Sports Full Logo (Only Logo in Menu) */}
        <Link
          href="/"
          className={`pointer-events-auto inline-flex items-center px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg border transition-all duration-300 group shrink-0 ${
            scrolled
              ? "bg-[#1B0D0B]/95 border-[#B77A53]/30 shadow-lg backdrop-blur-md"
              : "bg-[#2A1512]/85 border-[#B77A53]/25 shadow-md backdrop-blur-md"
          }`}
        >
          <img
            src="/images/ip-logo-white.png"
            alt="IPSPORTS"
            className="h-7 sm:h-9 md:h-10 lg:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Center Pill Container: Menu Items */}
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto hidden md:flex items-center gap-1 lg:gap-2 px-3 py-2 rounded-lg border transition-all duration-300 ${
            scrolled
              ? "bg-[#1B0D0B]/95 border-[#B77A53]/30 shadow-lg backdrop-blur-md"
              : "bg-[#2A1512]/85 border-[#B77A53]/25 shadow-md backdrop-blur-md"
          }`}
        >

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
                    onClick={() => setServicesOpen(true)}
                    aria-expanded={servicesOpen}
                    className={`flex items-center gap-1 px-2.5 lg:px-3.5 py-1.5 rounded-lg text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#54271D]/60 text-[#F4A477]"
                        : "text-[#F7F3EF]/90 hover:text-[#F4A477] hover:bg-[#54271D]/35"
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
                      <div className="bg-[#1B0D0B]/95 backdrop-blur-md border border-[#B77A53]/30 rounded-lg py-1.5 shadow-2xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-200 ${
                              pathname === sub.href
                                ? "text-[#F4A477] bg-[#54271D]/45"
                                : "text-[#F7F3EF]/85 hover:text-[#F4A477] hover:bg-[#54271D]/30"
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
                    ? "bg-[#54271D]/60 text-[#F4A477]"
                    : "text-[#F7F3EF]/90 hover:text-[#F4A477] hover:bg-[#54271D]/35"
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
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold shadow-md transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-95 cursor-pointer"
          >
            Enquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 rounded-lg bg-[#2A1512]/90 border border-[#B77A53]/30 text-[#F7F3EF] hover:text-[#F4A477] backdrop-blur-md shadow-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-4 sm:mx-6 mt-2.5 rounded-lg bg-[#1B0D0B]/98 backdrop-blur-xl border border-[#B77A53]/30 p-5 space-y-3 shadow-2xl">
          {menuItems.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <div key={item.label} className="space-y-1.5">
                <Link
                  href={item.href}
                  className={`block px-3 py-2 rounded-lg text-sm uppercase tracking-[0.16em] font-bold transition-colors ${
                    isActive
                      ? "bg-[#54271D]/60 text-[#F4A477]"
                      : "text-[#F7F3EF] hover:bg-[#54271D]/35"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-1 border-l border-[#B77A53]/25 ml-3">
                    {item.children
                      .filter((c) => c.href !== "/services")
                      .map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`block px-2.5 py-1.5 rounded-lg text-xs uppercase tracking-[0.15em] ${
                            pathname === sub.href
                              ? "text-[#F4A477] bg-[#54271D]/45"
                              : "text-[#F7F3EF]/75 hover:text-[#F4A477]"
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

          <div className="pt-2 border-t border-[#B77A53]/25">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEnquiry();
              }}
              className="block w-full text-center px-5 py-3 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold cursor-pointer"
            >
              Enquire
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
