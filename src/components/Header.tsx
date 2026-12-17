"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { MAIN_NAV, SITE_CONFIG } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-stage/92 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center"
          onClick={() => setMobileOpen(false)}
          aria-label={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`}
        >
          <Image
            src="/images/logo-gabriel-locher.png"
            alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`}
            width={1024}
            height={256}
            priority
            className="h-11 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-12 lg:h-14"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Menu principal" className="hidden items-center gap-7 lg:flex">
          {MAIN_NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors ${
                  isActive
                    ? "font-medium text-gold-light"
                    : "text-ivory/80 hover:text-ivory"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/orcamento"
            className="btn-dourado ml-2 inline-flex items-center justify-center rounded-[2px] px-5 py-2.5 text-sm tracking-wide"
          >
            Pedir orçamento
          </Link>
        </nav>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="inline-flex items-center justify-center rounded-[2px] border border-gold/40 p-2 text-gold-light transition-colors hover:border-gold hover:bg-gold/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-stage px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Menu principal mobile" className="flex flex-col gap-1">
            {MAIN_NAV.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-[2px] px-3 py-3 text-base transition-colors ${
                    isActive
                      ? "bg-white/5 font-medium text-gold-light"
                      : "text-ivory/85 hover:bg-white/5 hover:text-ivory"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/orcamento"
              onClick={() => setMobileOpen(false)}
              className="btn-dourado mt-3 inline-flex items-center justify-center rounded-[2px] px-5 py-3 text-center text-sm tracking-wide"
            >
              Pedir orçamento
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
