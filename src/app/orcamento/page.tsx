import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BrazilMapIcon } from "@/components/BrazilMapIcon";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { getBreadcrumbJsonLd } from "@/lib/schema";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Pedir Orçamento — Proposta Sob Medida para seu Evento",
  description:
    "Solicite uma proposta personalizada para contratar Gabriel Locher em casamentos, eventos corporativos, aniversários adultos e bodas. Shows em todo o Brasil.",
  alternates: { canonical: `${SITE_CONFIG.url}/orcamento` },
};

export default function OrcamentoPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Pedir Orçamento", path: "/orcamento" },
  ]);

  const whatsappDirect = buildWhatsAppUrl(
    "Olá! Visitei a página de orçamento do Gabriel Locher e gostaria de conversar sobre meu evento."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Contratação e Propostas"
        title="Solicite um orçamento"
        highlight="sob medida."
        description="Preencha os dados do seu evento abaixo. Analisamos o formato mais indicado, o porte do espaço e a logística da sua cidade para enviar uma proposta clara e personalizada."
        ctaLabel=""
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* FORMULÁRIO */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-[3px] border border-ink/10 bg-white p-9 text-sm text-ink-muted">
                  Carregando formulário...
                </div>
              }
            >
              <QuoteForm />
            </Suspense>
          </div>

          {/* COLUNA DE APOIO E CONTATO DIRETO */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[3px] border border-gold/40 bg-stage p-7 text-ivory">
              <div className="inline-flex items-center gap-2 rounded-[2px] border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase">
                <BrazilMapIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{SITE_CONFIG.coverage}</span>
              </div>

              <h2 className="mt-4 font-serif text-2xl font-medium text-ivory">
                Como funciona a proposta
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-ivory/78">
                Cada proposta é montada conforme o formato musical escolhido, a cidade do
                evento, a estrutura do local e a logística envolvida.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ivory/78">
                Realizamos shows em todo o Brasil: deslocamento, hospedagem e diárias fora
                da base logística ({SITE_CONFIG.baseCity}) entram calculados com
                transparência na proposta.
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs text-ivory/80">
                {[
                  "Recomendação honesta do formato ideal",
                  "Alinhamento direto com noivos, empresa ou assessoria",
                  "Atendimento ágil via WhatsApp ou e-mail",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-7">
              <h3 className="font-serif text-2xl font-medium text-ink">
                Prefere falar diretamente?
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Se já tiver data e cidade definidas, também pode chamar nossa produção
                direto pelo WhatsApp ou e-mail.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dourado flex w-full items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex w-full items-center justify-center gap-2 rounded-[2px] border border-ink/20 bg-white px-5 py-3 text-xs font-semibold tracking-wider text-ink transition-colors hover:border-gold-dark hover:text-gold-dark"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5 px-1 text-xs text-ink-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <p>
                Seus dados são utilizados exclusivamente para responder ao seu pedido de
                orçamento e nunca são compartilhados com terceiros.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <TestimonialsSection
        eyebrow="Prova social"
        title="Veja o que dizem quem já contratou Gabriel Locher."
        background="linen"
        borderTop
      />
    </>
  );
}
