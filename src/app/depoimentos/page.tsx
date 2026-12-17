import type { Metadata } from "next";
import { ExternalLink, MessageSquareQuote, ShieldCheck, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TestimonialsCatalog } from "@/components/TestimonialsGrid";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { CtaBanner } from "@/components/CtaBanner";
import { SITE_CONFIG } from "@/data/site";
import { getBreadcrumbJsonLd } from "@/lib/schema";
import { getTestimonials } from "@/lib/testimonials";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Depoimentos de Clientes — Casamentos, Corporativo e Celebrações",
  description:
    "Veja o que dizem noivos, assessorias, empresas e famílias que contrataram Gabriel Locher para seus eventos em todo o Brasil.",
  alternates: { canonical: `${SITE_CONFIG.url}/depoimentos` },
};

export default async function DepoimentosPage() {
  const { items } = await getTestimonials();
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Depoimentos", path: "/depoimentos" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Prova social real"
        title="O que dizem quem"
        highlight="já viveu essa noite."
        description="Relatos reais de noivos, assessorias, produtores corporativos e famílias — reunindo avaliações no Google e mensagens recebidas após os shows."
        ctaLabel="Pedir orçamento para meu evento"
        ctaHref="/orcamento"
      />

      {/* CATÁLOGO DE DEPOIMENTOS (INTEGRADO À PLANILHA bd_gabriel) */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b border-ink/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Avaliações por categoria
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-ink">
                Depoimentos verificados
              </h2>
            </div>

            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dourado inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
            >
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>Ver avaliações no Google</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <TestimonialsCatalog items={items} />
        </div>
      </section>

      {/* ESPAÇO PARA PRINTS DE WHATSAPP E FOTOS AUTORIZADAS DO DROPBOX */}
      <section className="border-t border-ink/8 bg-linen py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              <MessageSquareQuote className="h-4 w-4" />
              <span>Mensagens pós-evento</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              Prints de WhatsApp e registros reais.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Espaço reservado para os prints de WhatsApp e fotos com contratantes do
              arquivo do Gabriel (publicados somente após autorização expressa de cada
              cliente).
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <MediaPlaceholder
              kind="image"
              aspect="4:5"
              theme="light"
              label="Print WhatsApp — Casamento"
              note="Captura de tela de mensagem real de noivos/assessoria (com autorização)."
            />
            <MediaPlaceholder
              kind="image"
              aspect="4:5"
              theme="light"
              label="Print WhatsApp — Corporativo"
              note="Captura de tela de retorno de empresa/produtor (com autorização)."
            />
            <MediaPlaceholder
              kind="image"
              aspect="4:5"
              theme="light"
              label="Print WhatsApp — Aniversário / Bodas"
              note="Captura de tela de celebração familiar/bodas (com autorização)."
            />
          </div>

          <div className="mt-8 flex items-center gap-2.5 text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 shrink-0 text-gold-dark" />
            <span>
              Respeitamos a privacidade dos contratantes: nomes, fotos e capturas só são
              publicados mediante autorização prévia.
            </span>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Quer levar essa mesma experiência para o seu evento?"
        description="Conte a data, a cidade e o formato que você imagina. Montamos uma proposta sob medida para a sua celebração."
      />
    </>
  );
}
