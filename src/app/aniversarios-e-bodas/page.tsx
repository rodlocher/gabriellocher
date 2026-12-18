import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Music, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { RandomTestimonialsGrid } from "@/components/TestimonialsGrid";
import { CtaBanner } from "@/components/CtaBanner";
import { SHOW_FORMATS, SITE_CONFIG } from "@/data/site";
import { getBreadcrumbJsonLd, getServiceJsonLd } from "@/lib/schema";
import {
  filterTestimonialsByCategory,
  getTestimonials,
} from "@/lib/testimonials";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Cantor e Banda para Aniversários Adultos (40, 50, 60, 70 e 80 anos) e Bodas",
  description:
    "Música ao vivo para aniversários de 40, 50, 60, 70 e 80 anos, bodas e celebrações familiares em todo o Brasil. Clássicos que emocionam e unem gerações do receptivo à pista.",
  alternates: { canonical: `${SITE_CONFIG.url}/aniversarios-e-bodas` },
};

export default async function AniversariosEBodasPage() {
  const { items } = await getTestimonials();
  const familyTestimonials = filterTestimonialsByCategory(items, [
    "aniversário",
    "aniversario",
    "bodas",
    "família",
  ]);

  const serviceSchema = getServiceJsonLd({
    name: "Show para Aniversários Adultos e Bodas — Gabriel Locher",
    description:
      "Cantor e banda para aniversários de 40, 50, 60, 70 e 80 anos, bodas de prata, ouro e celebrações familiares em todo o Brasil.",
    path: "/aniversarios-e-bodas",
    serviceType: "Música ao vivo para aniversários adultos e bodas",
  });
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Aniversários Adultos e Bodas", path: "/aniversarios-e-bodas" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Aniversários de 40, 50, 60, 70, 80 anos e Bodas"
        title="Clássicos que emocionam e"
        highlight="unem todas as gerações."
        description="Da elegância da chegada dos familiares e amigos à alegria de cantar e dançar juntos: um repertório afetivo que celebra histórias de vida com sofisticação e energia."
        ctaLabel="Pedir orçamento para sua celebração"
        ctaHref="/orcamento?evento=aniversario-bodas"
        secondaryLabel="Conhecer os formatos"
        secondaryHref="/formatos"
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Celebrações familiares memoráveis
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Música que respeita a conversa no início e convida todos para a pista.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Em aniversários de 40, 50, 60, 70 ou 80 anos e em bodas de prata ou ouro,
                a sala reúne amigos de longa data, filhos e netos. Os clássicos dos anos
                60, 70 e 80, o jazz dos grandes crooners e a música brasileira de
                qualidade criam uma ponte imediata entre todas as idades.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-6">
                  <Heart className="h-5 w-5 text-gold-dark" />
                  <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                    Memória afetiva
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    Canções que marcaram épocas, cantadas com respeito aos arranjos
                    originais e emoção genuína.
                  </p>
                </div>

                <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-6">
                  <Music className="h-5 w-5 text-gold-dark" />
                  <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                    Do receptivo à pista
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    Volume agradável durante abraços, fotos e jantar — evoluindo com
                    naturalidade para momentos dançantes.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaPlaceholder
                kind="image"
                aspect="4:3"
                theme="light"
                label="Aniversário Adulto / Bodas"
                note="Foto de celebração adulta ou bodas com família e convidados sorrindo e curtindo o show."
              />
            </div>
          </div>
        </div>
      </section>

      {/* FORMATOS RECOMENDADOS */}
      <section className="border-y border-ink/8 bg-linen py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Formatos sob medida
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              Do jantar intimista em casa ao grande salão de festas.
            </h2>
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
                    {format.idealSize}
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
                    <span>Ver formato completo</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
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
                Histórias de celebrações inesquecíveis.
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

          <RandomTestimonialsGrid items={familyTestimonials} count={4} />
        </div>
      </section>

      <CtaBanner
        title="Vamos celebrar essa data com música inesquecível?"
        description="Conte a data, a cidade, quantos convidados estarão presentes e qual clima vocês sonham para a comemoração."
        ctaLabel="Pedir orçamento para aniversário ou bodas"
        ctaHref="/orcamento?evento=aniversario-bodas"
        whatsappMessage="Olá! Gostaria de solicitar uma proposta do Gabriel Locher para um aniversário / bodas."
      />
    </>
  );
}
