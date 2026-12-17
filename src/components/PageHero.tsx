import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrazilMapIcon } from "@/components/BrazilMapIcon";
import { SITE_CONFIG } from "@/data/site";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showNationalBadge?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  ctaLabel = "Pedir orçamento sob medida",
  ctaHref = "/orcamento",
  secondaryLabel,
  secondaryHref,
  showNationalBadge = true,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-stage text-ivory">
      {/* Iluminação de palco esfumaçada sutil no topo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-x-0 -top-24 h-[420px] opacity-85 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,175,55,0.2) 0%, rgba(184,134,11,0.08) 48%, rgba(12,12,15,0) 100%)",
          }}
        />
        <div
          className="absolute -top-20 left-[22%] h-[420px] w-[320px] -translate-x-1/2 origin-top rotate-[12deg] blur-[54px]"
          style={{
            background:
              "radial-gradient(ellipse 42% 95% at 50% 0%, rgba(252,246,186,0.28) 0%, rgba(212,175,55,0.12) 45%, rgba(212,175,55,0) 100%)",
          }}
        />
        <div
          className="absolute -top-20 left-[52%] h-[460px] w-[360px] -translate-x-1/2 origin-top blur-[58px]"
          style={{
            background:
              "radial-gradient(ellipse 44% 95% at 50% 0%, rgba(255,235,168,0.3) 0%, rgba(212,175,55,0.13) 45%, rgba(212,175,55,0) 100%)",
          }}
        />
        <div
          className="absolute -top-20 left-[80%] h-[420px] w-[320px] -translate-x-1/2 origin-top -rotate-[12deg] blur-[54px]"
          style={{
            background:
              "radial-gradient(ellipse 42% 95% at 50% 0%, rgba(252,246,186,0.26) 0%, rgba(212,175,55,0.11) 45%, rgba(212,175,55,0) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          {showNationalBadge && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-[2px] border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-medium tracking-[0.18em] text-gold-light uppercase">
              <BrazilMapIcon className="h-4 w-4 shrink-0" />
              <span>{SITE_CONFIG.coverage}</span>
            </div>
          )}

          <p className="text-xs font-semibold tracking-[0.26em] text-gold uppercase">
            {eyebrow}
          </p>

          <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
            {title}{" "}
            {highlight && <span className="italic text-gold-light">{highlight}</span>}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {description}
          </p>

          {(ctaLabel || secondaryLabel) && (
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              {ctaLabel && (
                <Link
                  href={ctaHref}
                  className="btn-dourado inline-flex items-center justify-center gap-2 rounded-[2px] px-7 py-3.5 text-sm tracking-wide"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="btn-dourado-outline inline-flex items-center justify-center gap-2 rounded-[2px] px-7 py-3.5 text-sm"
                >
                  <span>{secondaryLabel}</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
