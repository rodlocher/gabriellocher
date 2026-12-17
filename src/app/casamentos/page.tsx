import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { RandomTestimonialsGrid } from "@/components/TestimonialsGrid";
import { CtaBanner } from "@/components/CtaBanner";
import { SHOW_FORMATS, SITE_CONFIG, WEDDING_FAQS } from "@/data/site";
import {
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getServiceJsonLd,
} from "@/lib/schema";
import {
  filterTestimonialsByCategory,
  getTestimonials,
} from "@/lib/testimonials";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Cantor e Banda para Casamentos",
  description:
    "Música ao vivo para casamentos em todo o Brasil. Gabriel Locher conduz do receptivo e jantar à abertura de pista, entregando a pista cheia para a próxima atração.",
  alternates: { canonical: `${SITE_CONFIG.url}/casamentos` },
};

export default async function CasamentosPage() {
  const { items } = await getTestimonials();
  const weddingTestimonials = filterTestimonialsByCategory(items, [
    "casamento",
    "noivos",
    "wedding",
  ]);

  const serviceSchema = getServiceJsonLd({
    name: "Show para Casamentos — Gabriel Locher",
    description:
      "Cantor e banda para festa de casamento em todo o Brasil: receptivo, jantar/coquetel e abertura de pista entregando a pista cheia para a próxima atração.",
    path: "/casamentos",
    serviceType: "Música ao vivo para casamento",
  });
  const faqSchema = getFaqJsonLd(WEDDING_FAQS);
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Casamentos", path: "/casamentos" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Casamentos • Noivos e Assessorias"
        title="Da chegada dos convidados à"
        highlight="pista cheia."
        description="Um show desenhado para a festa de casamento: começa leve e sofisticado no receptivo e no jantar, envolve todas as gerações e abre a pista com energia para entregar o salão aquecido à próxima atração."
        ctaLabel="Pedir orçamento para casamento"
        ctaHref="/orcamento?evento=casamento"
        secondaryLabel="Ver formatos para casamento"
        secondaryHref="#formatos-casamento"
      />

      {/* COMO FUNCIONA NA FESTA */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                A jornada musical da festa
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Cada momento do casamento pede uma temperatura exata.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Para noivos e assessorias, o maior desafio musical da recepção é manter o
                refinamento sem deixar a festa morna — e abrir a pista sem assustar os
                convidados. A apresentação contínua de Gabriel Locher resolve essa
                transição de forma orgânica.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  {
                    title: "1. Receptivo & primeiros brindes",
                    text: "Música elegante em volume confortável para os convidados se encontrarem, conversarem e entrarem no clima da celebração.",
                  },
                  {
                    title: "2. Jantar / Coquetel memorável",
                    text: "Clássicos de jazz, Sinatra, crooners e grandes canções brasileiras e internacionais que agradam pais, avós, padrinhos e amigos.",
                  },
                  {
                    title: "3. Abertura de pista contagiante",
                    text: "Sem pausas bruscas, o ritmo cresce e convida o salão para dançar — entregando a pista cheia e aquecida para o DJ ou próxima atração.",
                  },
                ].map((step) => (
                  <div
                    key={step.title}
                    className="rounded-[3px] border border-ink/10 bg-linen/60 p-5"
                  >
                    <h3 className="font-serif text-xl font-medium text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <MediaPlaceholder
                kind="image"
                aspect="4:3"
                theme="light"
                label="Foto de Casamento"
                note="Gabriel Locher cantando em recepção de casamento elegante, com iluminação cênica e convidados ao fundo."
              />

              {/* Diferença entre Cerimônia e Festa */}
              <div className="rounded-[3px] border border-gold-dark/30 bg-linen p-7">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-ink">
                      Cerimônia × Festa: qual é o papel do show?
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      A <strong>cerimônia</strong> segue um roteiro protocolar (entradas,
                      votos e bênçãos) normalmente conduzido por coral ou grupo de
                      cerimônia. O show de <strong>Gabriel Locher</strong> é focado na{" "}
                      <strong>festa (recepção)</strong> — do receptivo e jantar até a
                      abertura de pista, onde a presença de palco e o repertório fazem
                      toda a diferença.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMATOS RECOMENDADOS */}
      <section
        id="formatos-casamento"
        className="border-y border-ink/8 bg-linen py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Formatos recomendados
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Escolha a formação ideal para o porte do seu casamento.
              </h2>
            </div>

            <Link
              href="/formatos"
              className="btn-dourado inline-flex items-center gap-2 rounded-[2px] px-6 py-3 text-sm"
            >
              <span>Ver comparativo completo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SHOW_FORMATS.map((format) => {
              const isFeatured = Boolean(format.featured);
              return (
                <article
                  key={format.slug}
                  className={`flex flex-col rounded-[3px] border p-6 ${
                    isFeatured
                      ? "border-gold/45 bg-stage text-ivory shadow-lg"
                      : "border-ink/10 bg-white text-ink"
                  }`}
                >
                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-[2px] px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${
                      isFeatured
                        ? "bg-gold/15 text-gold-light"
                        : "bg-linen text-gold-dark"
                    }`}
                  >
                    {isFeatured ? (
                      <Sparkles className="h-3 w-3" />
                    ) : (
                      <Users className="h-3 w-3" />
                    )}
                    {format.scale}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium">{format.name}</h3>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isFeatured ? "text-gold-light" : "text-gold-dark"
                    }`}
                  >
                    {format.musiciansCount}
                  </p>
                  <p
                    className={`mt-3 flex-1 text-sm leading-relaxed ${
                      isFeatured ? "text-ivory/75" : "text-ink-muted"
                    }`}
                  >
                    {format.summary}
                  </p>
                  <Link
                    href={`/formatos/${format.slug}`}
                    className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${
                      isFeatured
                        ? "text-gold-light hover:text-ivory"
                        : "text-ink hover:text-gold-dark"
                    }`}
                  >
                    <span>Ver vídeos e repertório</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>

          {/* Checklist para assessorias */}
          <div className="mt-12 rounded-[3px] border border-ink/10 bg-white p-8">
            <h3 className="font-serif text-2xl font-medium text-ink">
              Para agilizar a sua proposta de casamento
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              No pedido de orçamento, informe quatro dados simples para montarmos uma
              proposta precisa para noivos ou assessoria:
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Data prevista da festa",
                "Cidade e espaço do evento",
                "Número estimado de convidados",
                "Momento desejado (receptivo, jantar e/ou pista)",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-ink"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Depoimentos
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                O que dizem quem viveu essa noite.
              </h2>
            </div>
            <Link
              href="/depoimentos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-gold-dark"
            >
              <span>Ver todos os depoimentos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <RandomTestimonialsGrid items={weddingTestimonials} count={3} />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink/8 bg-linen/60 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Perguntas frequentes
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              Dúvidas comuns sobre casamento.
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {WEDDING_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[3px] border border-ink/10 bg-white p-6 open:border-gold-dark/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-medium text-ink">
                  <span>{faq.question}</span>
                  <span className="text-gold-dark transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Vamos planejar a música do seu casamento?"
        description="Envie a data, a cidade, o número estimado de convidados e o clima que vocês imaginam para a festa. Retornamos com uma proposta sob medida."
        ctaLabel="Solicitar orçamento de casamento"
        ctaHref="/orcamento?evento=casamento"
        whatsappMessage="Olá! Gostaria de solicitar uma proposta do Gabriel Locher para o nosso casamento."
      />
    </>
  );
}
