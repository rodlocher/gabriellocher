import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SITE_CONFIG } from "@/data/site";
import { getBreadcrumbJsonLd } from "@/lib/schema";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba como os dados enviados pelo formulário de orçamento e canais de contato do site oficial de Gabriel Locher são tratados em conformidade com a LGPD.",
  alternates: { canonical: `${SITE_CONFIG.url}/privacidade` },
};

export default function PrivacidadePage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Política de Privacidade", path: "/privacidade" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Transparência e LGPD"
        title="Política de"
        highlight="Privacidade."
        description="Como coletamos, utilizamos e protegemos as informações enviadas por você nos canais de contato e orçamento deste site."
        ctaLabel=""
        showNationalBadge={false}
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-ink-muted sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-medium text-ink">
              1. Quais dados coletamos
            </h2>
            <p className="mt-2">
              Coletamos apenas os dados que você informa voluntariamente ao preencher o{" "}
              <Link href="/orcamento" className="text-gold-dark underline">
                formulário de pedido de orçamento
              </Link>{" "}
              ou ao entrar em contato por WhatsApp e e-mail: nome, telefone/WhatsApp,
              e-mail e informações sobre o seu evento (tipo de evento, data prevista,
              cidade, local, estimativa de convidados, formato desejado e mensagem).
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-ink">
              2. Finalidade do uso
            </h2>
            <p className="mt-2">
              Os dados enviados são utilizados exclusivamente para:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Verificar disponibilidade de agenda para a data informada;</li>
              <li>Elaborar e enviar propostas personalizadas de apresentação musical;</li>
              <li>
                Realizar o atendimento e alinhamento técnico com contratantes,
                assessorias e produtores.
              </li>
            </ul>
            <p className="mt-2">
              Não vendemos, alugamos nem compartilhamos seus dados pessoais com terceiros
              para fins comerciais ou publicitários.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-ink">
              3. Depoimentos, fotos e prints de clientes
            </h2>
            <p className="mt-2">
              Nomes, fotografias e mensagens de clientes exibidos na seção de depoimentos
              deste site são publicados exclusivamente mediante autorização prévia dos
              respectivos titulares ou a partir de avaliações públicas voluntárias.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-ink">
              4. Armazenamento e direitos do titular (LGPD)
            </h2>
            <p className="mt-2">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018),
              você pode solicitar a qualquer momento a confirmação, atualização ou
              exclusão dos seus dados de contato enviando uma mensagem para{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-gold-dark underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>

          <div className="border-t border-ink/10 pt-6 text-xs text-ink-muted">
            Última atualização: Dezembro de 2026 • {SITE_CONFIG.name} —{" "}
            {SITE_CONFIG.tagline}.
          </div>
        </div>
      </section>

      <TestimonialsSection
        eyebrow="Quem já contratou"
        title="A experiência nas palavras de noivos, empresas e famílias."
        background="linen"
        borderTop
      />
    </>
  );
}
