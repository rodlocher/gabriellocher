import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { GUIDES } from "@/data/guides";
import { SITE_CONFIG } from "@/data/site";
import { getBreadcrumbJsonLd } from "@/lib/schema";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Guias de Contratação — Música ao Vivo para Casamentos e Eventos",
  description:
    "Guias práticos preparados por Gabriel Locher para ajudar noivos, assessorias, empresas e famílias a escolher o formato musical, o repertório e a estrutura ideais para seu evento.",
  alternates: { canonical: `${SITE_CONFIG.url}/guias` },
};

export default function GuiasIndexPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Guias", path: "/guias" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Guias de Contratação"
        title="Tudo o que você precisa saber antes de"
        highlight="contratar a música do seu evento."
        description="Respostas diretas e práticas sobre formatos, repertório, receptivo, pista, som e iluminação — escritas para noivos, assessorias, empresas e famílias."
        ctaLabel="Pedir orçamento sob medida"
        ctaHref="/orcamento"
        secondaryLabel="Comparar os 4 formatos"
        secondaryHref="/formatos"
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="group flex flex-col justify-between rounded-[3px] border border-ink/10 bg-white p-7 transition-all hover:border-gold-dark/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wider uppercase">
                    <span className="rounded-[2px] bg-linen px-2.5 py-1 text-gold-dark">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="h-3 w-3" />
                      {guide.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink group-hover:text-gold-dark">
                    <Link href={`/guias/${guide.slug}`}>{guide.title}</Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {guide.description}
                  </p>
                </div>

                <Link
                  href={`/guias/${guide.slug}`}
                  className="mt-6 inline-flex items-center gap-2 border-t border-ink/8 pt-4 text-xs font-semibold tracking-wider text-ink uppercase transition-colors group-hover:text-gold-dark"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Ler guia completo</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection
        eyebrow="Quem já contratou"
        title="A experiência nas palavras de noivos, empresas e famílias."
        background="linen"
        borderTop
      />

      <CtaBanner
        title="Prefere conversar diretamente sobre o seu evento?"
        description="Envie a data, a cidade e o porte da sua festa. Indicamos o formato mais adequado com uma proposta sob medida."
      />
    </>
  );
}
