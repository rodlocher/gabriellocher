import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { getGuideBySlug, GUIDES } from "@/data/guides";
import { SITE_CONFIG } from "@/data/site";
import {
  getArticleJsonLd,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
} from "@/lib/schema";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `${SITE_CONFIG.url}/guias/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `${SITE_CONFIG.url}/guias/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = guide.relatedSlugs
    .map((s) => getGuideBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const articleSchema = getArticleJsonLd({
    title: guide.title,
    description: guide.description,
    path: `/guias/${guide.slug}`,
  });
  const faqSchema = getFaqJsonLd(guide.faqs);
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Guias", path: "/guias" },
    { name: guide.shortTitle, path: `/guias/${guide.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
        eyebrow={`Guia • ${guide.category}`}
        title={guide.title}
        description={guide.description}
        ctaLabel={guide.primaryCta.label}
        ctaHref={guide.primaryCta.href}
        secondaryLabel={guide.secondaryCta.label}
        secondaryHref={guide.secondaryCta.href}
        showNationalBadge={false}
      />

      <article className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <Link
              href="/guias"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-muted uppercase hover:text-gold-dark"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Todos os guias</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <Clock className="h-3.5 w-3.5 text-gold-dark" />
              <span>{guide.readingTime} • Por Gabriel Locher</span>
            </span>
          </div>

          {/* BLOCO DE RESPOSTA DIRETA (AEO / GEO) */}
          <div className="rounded-[3px] border border-gold-dark/35 bg-linen p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Resumo direto</span>
            </div>
            <p className="mt-3 text-base leading-relaxed font-medium text-ink">
              {guide.directAnswer}
            </p>
          </div>

          {/* SEÇÕES DO GUIA */}
          <div className="mt-10 space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-3xl font-medium leading-tight text-ink">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-muted">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-3 rounded-[3px] border border-ink/10 bg-white p-6">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* FAQ DO GUIA */}
          {guide.faqs.length > 0 && (
            <section className="mt-14 border-t border-ink/10 pt-12">
              <h2 className="font-serif text-3xl font-medium text-ink">
                Perguntas rápidas sobre este tema
              </h2>
              <div className="mt-6 space-y-4">
                {guide.faqs.map((faq) => (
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
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* PRÓXIMOS PASSOS */}
          <div className="mt-14 rounded-[3px] border border-gold/40 bg-stage p-7 text-ivory">
            <h3 className="font-serif text-2xl font-medium text-ivory">
              Quer aplicar isso ao seu evento?
            </h3>
            <p className="mt-2 text-sm text-ivory/75">
              Veja os vídeos e playlists dos nossos quatro formatos ou peça uma proposta
              sob medida para a sua data e cidade.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={guide.primaryCta.href}
                className="btn-dourado inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
              >
                <span>{guide.primaryCta.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={guide.secondaryCta.href}
                className="btn-dourado-outline inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
              >
                <span>{guide.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* GUIAS RELACIONADOS */}
      {relatedGuides.length > 0 && (
        <section className="border-t border-ink/8 bg-linen py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-medium text-ink">
              Continue lendo
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/guias/${rel.slug}`}
                  className="group rounded-[3px] border border-ink/10 bg-white p-6 transition-colors hover:border-gold-dark/50"
                >
                  <span className="text-[11px] font-semibold tracking-wider text-gold-dark uppercase">
                    {rel.category}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-ink group-hover:text-gold-dark">
                    {rel.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {rel.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <TestimonialsSection
        eyebrow="Quem já contratou"
        title="O que dizem quem viveu essa experiência."
        background="ivory"
        borderTop
      />

      <CtaBanner />
    </>
  );
}
