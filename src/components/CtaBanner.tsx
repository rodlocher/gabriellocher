import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrazilMapIcon } from "@/components/BrazilMapIcon";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";

type CtaBannerProps = {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  whatsappMessage?: string;
};

export function CtaBanner({
  title = "Vamos desenhar a música ideal para o seu evento?",
  description = "Conte a data, a cidade, o tipo de evento e o número estimado de convidados. Montamos uma proposta sob medida com o formato mais indicado para a sua noite.",
  ctaLabel = "Pedir orçamento agora",
  ctaHref = "/orcamento",
  whatsappMessage = "Olá! Visitei o site do Gabriel Locher e gostaria de solicitar uma proposta para meu evento.",
}: CtaBannerProps) {
  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  return (
    <section className="relative overflow-hidden bg-stage py-20 text-ivory sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,162,88,0.16),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-[2px] border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-gold-light uppercase">
          <BrazilMapIcon className="h-4 w-4 shrink-0" />
          <span>{SITE_CONFIG.coverage}</span>
        </span>

        <h2 className="mt-6 font-serif text-4xl font-medium leading-tight text-ivory sm:text-5xl">
          {title}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/75">
          {description}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={ctaHref}
            className="btn-dourado inline-flex w-full items-center justify-center gap-2 rounded-[2px] px-8 py-4 text-sm tracking-wide sm:w-auto"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dourado-outline inline-flex w-full items-center justify-center gap-2 rounded-[2px] px-8 py-4 text-sm sm:w-auto"
          >
            <span>Falar pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
