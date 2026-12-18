import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Download,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Mail,
  Music,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { SITE_CONFIG } from "@/data/site";
import { getBreadcrumbJsonLd } from "@/lib/schema";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Sobre Gabriel Locher — O Novo Crooner Brasileiro",
  description:
    "Conheça a trajetória de Gabriel Locher: formado em Música pela USP de Ribeirão Preto, passagens por óperas, musicais, orquestras, Rod Hanna, SESC e SESI, até o nascimento de O Novo Crooner Brasileiro.",
  alternates: { canonical: `${SITE_CONFIG.url}/sobre` },
};

const CAREER_MILESTONES = [
  {
    title: "Formação em Música pela USP",
    text: "Sólida base técnica, vocal e musical construída na Universidade de São Paulo (USP de Ribeirão Preto), que sustenta a precisão e a elegância de cada apresentação.",
  },
  {
    title: "Corais, Óperas e Musicais",
    text: "Experiência de palco desde a década de 1990 em montagens líricas, teatro musical e grandes corais — desenvolvendo domínio vocal, interpretação e presença cênica.",
  },
  {
    title: "Orquestras, Rod Hanna, SESC e SESI",
    text: "Passagens marcantes ao lado de orquestras (como a Orquestra Sinfônica de Ribeirão Preto), colaborações de destaque como Rod Hanna e temporadas em teatros, SESC e SESI.",
  },
  {
    title: "O Novo Crooner Brasileiro",
    text: "O encontro entre a sofisticação dos grandes intérpretes clássicos e a energia dos grandes bailes — traduzido em quatro formatos sob medida para eventos em todo o Brasil.",
  },
];

export default function SobrePage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Sobre Gabriel Locher", path: "/sobre" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Trajetória e autoridade artística"
        title="Gabriel Locher,"
        highlight="O Novo Crooner Brasileiro."
        description="Da formação acadêmica em Música pela USP e palcos de óperas, orquestras e musicais até um dos espetáculos mais sofisticados e dançantes para eventos no Brasil."
        ctaLabel="Pedir orçamento para seu evento"
        ctaHref="/orcamento"
        secondaryLabel="Área do Contratante e Imprensa"
        secondaryHref="#imprensa"
      />

      {/* BIOGRAFIA E FOTOS */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <MediaPlaceholder
                kind="image"
                aspect="4:5"
                theme="light"
                label="Foto Oficial Editorial"
                note="Retrato oficial de alta qualidade do Gabriel Locher (traje social / smoking / palco)."
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                A história por trás do palco
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Técnica de concerto, carisma de crooner e leitura de pista.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  Formado em Música pela Universidade de São Paulo (USP de Ribeirão
                  Preto), Gabriel Locher construiu uma trajetória rara no mercado de
                  eventos brasileiro: antes de levar sua assinatura aos grandes
                  casamentos, convenções corporativas e celebrações privadas, moldou sua
                  voz e presença cênica em corais, óperas, musicais e concertos ao lado
                  de orquestras.
                </p>
                <p>
                  Com passagens por projetos de grande repercussão — incluindo Rod Hanna
                  e apresentações em unidades do SESC e do SESI —, deu vida ao conceito
                  de <strong>O Novo Crooner Brasileiro</strong>: resgatar a elegância dos
                  grandes intérpretes clássicos e dos bailes de gala em um espetáculo
                  contemporâneo, envolvente e feito para todas as gerações.
                </p>
                <p>
                  Com base logística em Ribeirão Preto (SP) e atuação em{" "}
                  <strong>todo o Brasil</strong>, Gabriel apresenta hoje quatro formatos
                  musicais cuidadosamente estruturados — do Solo intimista à banda
                  completa com trio de metais e visual para painel de LED.
                </p>
              </div>

              {/* MARCOS DA TRAJETÓRIA */}
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {CAREER_MILESTONES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[3px] border border-ink/10 bg-linen/70 p-6"
                  >
                    <h3 className="font-serif text-xl font-medium text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NÚMEROS E CREDENCIAIS */}
      <section className="border-y border-ink/8 bg-stage py-16 text-ivory">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: GraduationCap,
              value: "USP",
              label: "Formação superior em Música",
            },
            {
              icon: Music,
              value: "4 formatos",
              label: "Do Solo à Banda com trio de metais",
            },
            {
              icon: Award,
              value: "SESC • SESI",
              label: "Teatros, orquestras, óperas e musicais",
            },
            {
              icon: Award,
              value: "Brasil",
              label: "Atendimento nacional para eventos",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-[3px] border border-white/10 bg-stage-elevated p-6"
              >
                <Icon className="h-5 w-5 text-gold" />
                <p className="mt-4 font-serif text-3xl font-medium text-gold-light">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ivory/70">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ÁREA DO CONTRATANTE E IMPRENSA (#imprensa) */}
      <section id="imprensa" className="bg-linen py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Área do Contratante e Imprensa
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              Press kit, fotos oficiais e materiais de produção.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Materiais para assessorias de eventos, produtores corporativos, teatros e
              imprensa. (Links para download serão conectados aos arquivos finais na
              etapa de publicação.)
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-[3px] border border-ink/10 bg-white p-7">
              <FileText className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Press Kit &amp; Release
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Biografia resumida e completa, histórico artístico e apresentação oficial
                do projeto O Novo Crooner Brasileiro.
              </p>
              <Link
                href="/orcamento?assunto=press-kit"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-dark uppercase hover:text-ink"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Solicitar press kit (PDF)</span>
              </Link>
            </div>

            <div className="rounded-[3px] border border-ink/10 bg-white p-7">
              <ImageIcon className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Fotos Oficiais e Logo
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Pacote com logotipo oficial em alta resolução (PNG/vetor) e fotos
                aprovadas para peças de divulgação e telão.
              </p>
              <a
                href="/images/logo-gabriel-locher.png"
                download="logo-gabriel-locher.png"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-dark uppercase hover:text-ink"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Baixar logo oficial (PNG)</span>
              </a>
            </div>

            <div className="rounded-[3px] border border-ink/10 bg-white p-7">
              <Mail className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                Contratação e Produção
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Canal direto para produtoras, assessorias de casamento, agências e
                imprensa em todo o Brasil.
              </p>
              <Link
                href="/orcamento"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-dark uppercase hover:text-ink"
              >
                <span>Falar com a produção</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection
        eyebrow="Quem já contratou"
        title="O reconhecimento de noivos, empresas e famílias."
        background="ivory"
        borderTop
      />

      <CtaBanner
        title="Quer conhecer qual formato se encaixa melhor no seu evento?"
        description="Converse com nossa equipe e receba uma recomendação sob medida para a sua data e cidade."
      />
    </>
  );
}
