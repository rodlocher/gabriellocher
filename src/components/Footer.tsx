import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrazilMapIcon } from "@/components/BrazilMapIcon";
import { FOOTER_LINKS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-stage text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Marca */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="group inline-flex items-center"
              aria-label={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`}
            >
              <Image
                src="/images/logo-gabriel-locher.png"
                alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`}
                width={1024}
                height={256}
                className="h-12 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-14"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              Clássicos elegantes que começam leves no receptivo e evoluem até a pista de
              dança. Quatro formatos musicais sob medida para casamentos, eventos
              corporativos, aniversários adultos e bodas.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-gold-light uppercase">
              <BrazilMapIcon className="h-4 w-4 shrink-0" />
              <span>{SITE_CONFIG.coverage}</span>
            </div>
          </div>

          {/* Eventos */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Eventos
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              {FOOTER_LINKS.eventos.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Formatos */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Formatos
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              {FOOTER_LINKS.formatos.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institucional & Contato */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Institucional
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              {FOOTER_LINKS.institucional.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Link
                href="/orcamento"
                className="btn-dourado inline-flex items-center gap-2 rounded-[2px] px-5 py-2.5 text-xs tracking-wider uppercase"
              >
                <span>Solicitar proposta</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.name} — {SITE_CONFIG.tagline}. Todos os direitos
            reservados.
          </p>
          <p>Atendimento nacional • Base logística em {SITE_CONFIG.baseCity}</p>
        </div>
      </div>
    </footer>
  );
}
