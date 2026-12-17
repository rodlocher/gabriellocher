import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Music2, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { RandomTestimonialsGrid } from "@/components/TestimonialsGrid";
import { CtaBanner } from "@/components/CtaBanner";
import { FORMATS_FAQS, SHOW_FORMATS, SITE_CONFIG } from "@/data/site";
import { getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/schema";
import { getTestimonials } from "@/lib/testimonials";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Formatos de Show — Solo, Duo Acústico, Four Jazz e Banda",
  description:
    "Compare os quatro formatos musicais de Gabriel Locher: Solo, Duo Acústico, Four Jazz (Quarteto) e De Volta aos Grandes Bailes (Banda com trio de metais). Vídeos, repertório, Spotify e YouTube em cada formato.",
  alternates: { canonical: `${SITE_CONFIG.url}/formatos` },
};

export default async function FormatosPage() {
  const { items } = await getTestimonials();
  const faqSchema = getFaqJsonLd(FORMATS_FAQS);
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Formatos", path: "/formatos" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Quatro produtos sob medida"
        title="Do intimista à banda completa com"
        highlight="trio de metais."
        description="Cada formato foi pensado para um porte de evento e clima de celebração. Clique em qualquer formação para assistir ao vídeo, conhecer o repertório e ouvir as playlists no Spotify e no YouTube."
        ctaLabel="Pedir recomendação de formato"
        ctaHref="/orcamento"
        secondaryLabel="Comparar os 4 formatos"
        secondaryHref="#comparativo"
      />

      {/* OS 4 PRODUTOS LADO A LADO */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {SHOW_FORMATS.map((format) => {
              const isFeatured = Boolean(format.featured);
              return (
                <article
                  key={format.slug}
                  className={`flex flex-col overflow-hidden rounded-[3px] border transition-all ${
                    isFeatured
                      ? "border-gold/50 bg-stage text-ivory shadow-xl"
                      : "border-ink/10 bg-white text-ink hover:border-gold-dark/45"
                  }`}
                >
                  <div className="p-4 pb-0">
                    <MediaPlaceholder
                      kind="image"
                      aspect="4:3"
                      theme={isFeatured ? "dark" : "light"}
                      label={format.name}
                      note={format.mediaNote}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${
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
                      <span
                        className={`text-xs font-medium ${
                          isFeatured ? "text-ivory/65" : "text-ink-muted"
                        }`}
                      >
                        {format.musiciansCount}
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-3xl font-medium">
                      {format.name}
                    </h2>
                    <p
                      className={`mt-1 text-xs font-semibold tracking-wide uppercase ${
                        isFeatured ? "text-gold-light" : "text-gold-dark"
                      }`}
                    >
                      {format.subtitle}
                    </p>

                    <p
                      className={`mt-4 flex-1 text-sm leading-relaxed ${
                        isFeatured ? "text-ivory/80" : "text-ink-muted"
                      }`}
                    >
                      {format.summary}
                    </p>

                    <dl
                      className={`mt-5 space-y-2 border-t pt-4 text-xs ${
                        isFeatured
                          ? "border-white/10 text-ivory/75"
                          : "border-ink/10 text-ink-muted"
                      }`}
                    >
                      <div>
                        <dt className="inline font-semibold">Formação: </dt>
                        <dd className="inline">{format.formation}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold">Duração: </dt>
                        <dd className="inline">{format.duration}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold">Ideal para: </dt>
                        <dd className="inline">{format.idealFor}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/formatos/${format.slug}`}
                        className="btn-dourado inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
                      >
                        <span>Ver vídeo, repertório e playlists</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARATIVO SIMPLES */}
      <section
        id="comparativo"
        className="border-y border-ink/8 bg-linen py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Comparativo rápido
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              Qual formato combina com o seu evento?
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[3px] border border-ink/10 bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-stage text-ivory">
                  <th className="px-6 py-4 font-serif text-lg font-medium">Formato</th>
                  <th className="px-6 py-4 font-serif text-lg font-medium">Formação</th>
                  <th className="px-6 py-4 font-serif text-lg font-medium">Duração</th>
                  <th className="px-6 py-4 font-serif text-lg font-medium">
                    Eventos e porte
                  </th>
                  <th className="px-6 py-4 text-right font-serif text-lg font-medium">
                    Detalhes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {SHOW_FORMATS.map((format) => (
                  <tr key={format.slug} className="hover:bg-linen/40">
                    <td className="px-6 py-4 font-semibold text-ink">{format.name}</td>
                    <td className="px-6 py-4 text-ink-muted">{format.formation}</td>
                    <td className="px-6 py-4 text-ink-muted">{format.duration}</td>
                    <td className="px-6 py-4 text-ink-muted">{format.idealSize}</td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/formatos/${format.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-gold-dark hover:text-ink"
                      >
                        <span>Abrir</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CURADORIA DE REPERTÓRIO */}
          <div className="mt-12 rounded-[3px] border border-gold-dark/30 bg-white p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                  <Music2 className="h-4 w-4" />
                  <span>Repertório curado por Gabriel Locher</span>
                </div>
                <h3 className="mt-3 font-serif text-3xl font-medium text-ink">
                  Excelência musical pensada do início ao fim da noite.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Em todos os formatos, o repertório é curado por Gabriel Locher com base
                  em clássicos internacionais e brasileiros já ensaiados pela banda. As
                  preferências dos contratantes são alinhadas previamente dentro desse
                  repertório (não trabalhamos com setlist livre enviado pelo cliente), o
                  que garante transições impecáveis e máxima qualidade artística.
                </p>
              </div>
              <div className="shrink-0 space-y-2.5 text-sm text-ink">
                {[
                  "Clássicos de crooners e jazz",
                  "Anos 60, 70 e 80 elegantes e dançantes",
                  "MPB clássica e grandes sucessos",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gold-dark" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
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
                Prova social
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Quem contratou recomenda.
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
          <RandomTestimonialsGrid items={items} count={3} />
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
              Dúvidas sobre os formatos.
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {FORMATS_FAQS.map((faq) => (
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
        title="Ainda em dúvida sobre qual formato escolher?"
        description="Conte o porte do seu evento, o espaço e o clima que você deseja. Indicamos o formato ideal com uma proposta personalizada."
        ctaLabel="Pedir recomendação e orçamento"
        ctaHref="/orcamento"
      />
    </>
  );
}
