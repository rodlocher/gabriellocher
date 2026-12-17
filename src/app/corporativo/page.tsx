import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Sliders,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { RandomTestimonialsGrid } from "@/components/TestimonialsGrid";
import { CtaBanner } from "@/components/CtaBanner";
import { CORPORATE_FAQS, SHOW_FORMATS, SITE_CONFIG } from "@/data/site";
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
  title: "Cantor e Banda para Eventos Corporativos e Confraternizações",
  description:
    "Show para festas de empresa, confraternizações, convenções, premiações, inaugurações e coquetéis em todo o Brasil. Estrutura profissional e repertório que agrada públicos diversos.",
  alternates: { canonical: `${SITE_CONFIG.url}/corporativo` },
};

const CORPORATE_OCCASIONS = [
  "Confraternizações e festas de fim de ano",
  "Convenções e encontros anuais de vendas",
  "Premiações, jantares de gala e homenagens",
  "Inaugurações e lançamentos de marca",
  "Coquetéis executivos e eventos de relacionamento",
  "Congressos e feiras empresariais",
];

export default async function CorporativoPage() {
  const { items } = await getTestimonials();
  const corporateTestimonials = filterTestimonialsByCategory(items, [
    "corporativo",
    "empresa",
    "consultoria",
    "confraternização",
  ]);

  const serviceSchema = getServiceJsonLd({
    name: "Show para Eventos Corporativos — Gabriel Locher",
    description:
      "Cantor e banda para confraternizações, convenções, premiações, inaugurações e coquetéis corporativos em todo o Brasil.",
    path: "/corporativo",
    serviceType: "Música ao vivo para eventos corporativos",
  });
  const faqSchema = getFaqJsonLd(CORPORATE_FAQS);
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Corporativo", path: "/corporativo" },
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
        eyebrow="Eventos Corporativos e Confraternizações"
        title="Sofisticação, pontualidade e"
        highlight="presença de palco."
        description="Para empresas, produtores e agências que buscam uma atração musical à altura da marca: repertório clássico que agrada diferentes gerações, postura impecável e alinhamento técnico profissional."
        ctaLabel="Solicitar proposta corporativa"
        ctaHref="/orcamento?evento=corporativo"
        secondaryLabel="Conhecer os 4 formatos"
        secondaryHref="/formatos"
      />

      {/* OCASIÕES E DIFERENCIAIS */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Onde o show se encaixa
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Uma atração segura para públicos mistos e eventos exigentes.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Em eventos de empresa, conviver com diretores, clientes, parceiros e
                equipes de diferentes faixas etárias exige sensibilidade musical. Gabriel
                Locher transita com naturalidade entre o clima executivo do coquetel e a
                celebração vibrante da confraternização.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {CORPORATE_OCCASIONS.map((occasion) => (
                  <li
                    key={occasion}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{occasion}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <MediaPlaceholder
                kind="image"
                aspect="4:3"
                theme="light"
                label="Evento Corporativo / Palco"
                note="Foto de apresentação corporativa ou palco estruturado com iluminação e plateia executiva."
              />
            </div>
          </div>

          {/* ESTRUTURA PROFISSIONAL E RIDER */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-7">
              <Building2 className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Integração com sua produtora
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Falamos a língua da produção de eventos: cronograma claro, pontualidade na
                passagem de som e adaptação ao roteiro de falas, premiações e homenagens.
              </p>
            </div>

            <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-7">
              <Sliders className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Rider técnico sem complicação
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Cada formato possui rider adequado ao porte do evento. Alinhamos som,
                iluminação, palco e (no show completo) painel de LED diretamente com a
                empresa técnica contratada, sem exigências desnecessárias.
              </p>
            </div>

            <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-7">
              <Award className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Atendimento em todo o Brasil
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Logística organizada de deslocamento, hospedagem e produção para eventos
                em qualquer cidade do país, sempre discriminada com clareza na proposta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FORMATOS PARA CORPORATIVO */}
      <section className="border-y border-ink/8 bg-linen py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Quatro escalas de produção
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              Do coquetel executivo à grande convenção anual.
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
                    {format.formation}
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
                    <span>Ver detalhes e vídeo</span>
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
                Avaliações
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Confiança de contratantes e produtores.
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

          <RandomTestimonialsGrid items={corporateTestimonials} count={3} />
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
              Dúvidas comuns sobre eventos corporativos.
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {CORPORATE_FAQS.map((faq) => (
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
        title="Precisa de uma proposta para o evento da sua empresa?"
        description="Envie a data, a cidade, o perfil do público e o formato desejado (ou peça nossa recomendação). Retornamos com uma proposta clara para a sua equipe."
        ctaLabel="Solicitar proposta corporativa"
        ctaHref="/orcamento?evento=corporativo"
        whatsappMessage="Olá! Gostaria de solicitar uma proposta do Gabriel Locher para um evento corporativo."
      />
    </>
  );
}
