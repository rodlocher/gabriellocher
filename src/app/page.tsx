import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Globe2,
  GraduationCap,
  Music2,
  Play,
  Quote,
  Sparkles,
  Users,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  EVENT_TYPES,
  HOME_FAQS,
  HOME_TESTIMONIALS,
  SHOW_FORMATS,
  SITE_CONFIG,
} from "@/data/site";
import { getHomeFaqJsonLd } from "@/lib/schema";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";

export default function HomePage() {
  const faqSchema = getHomeFaqJsonLd();
  const whatsappHref = buildWhatsAppUrl(
    "Olá! Visitei o site do Gabriel Locher e gostaria de solicitar uma proposta para meu evento."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. HERO ESCURO — PALCO EM TELA CHEIA E SOFISTICAÇÃO */}
      <section className="relative overflow-hidden bg-stage text-ivory">
        {/* Foto de fundo do palco */}
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/hero-gabriel-locher.jpg"
            alt="Gabriel Locher — O Novo Crooner Brasileiro ao vivo com sua banda"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_20%] opacity-95 lg:object-right"
          />
          {/* Degradê suave apenas na esquerda para garantir leitura mantendo a montagem à direita 100% viva */}
          <div className="absolute inset-0 bg-gradient-to-r from-stage/95 via-stage/55 via-45% to-transparent" />
          {/* Vinheta vertical integrando topo e base */}
          <div className="absolute inset-0 bg-gradient-to-t from-stage via-transparent to-stage/50" />
        </div>

        {/* Iluminação de palco esfumaçada: 4 refletores difusos vindo do topo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
        >
          {/* Névoa atmosférica quente (haze de palco) */}
          <div
            className="absolute inset-x-0 -top-24 h-[460px] opacity-85 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse 85% 65% at 50% 0%, rgba(212,175,55,0.24) 0%, rgba(184,134,11,0.1) 48%, rgba(12,12,15,0) 100%)",
            }}
          />

          {/* Feixe esfumaçado 1 — Esquerda */}
          <div
            className="absolute -top-20 left-[14%] h-[540px] w-[340px] -translate-x-1/2 origin-top rotate-[16deg] blur-[54px]"
            style={{
              background:
                "radial-gradient(ellipse 42% 95% at 50% 0%, rgba(252,246,186,0.34) 0%, rgba(212,175,55,0.16) 42%, rgba(212,175,55,0.04) 72%, rgba(212,175,55,0) 100%)",
            }}
          />
          <div className="absolute -top-3 left-[14%] h-8 w-28 -translate-x-1/2 rounded-full bg-[#fcf6ba]/45 blur-xl" />

          {/* Feixe esfumaçado 2 — Centro-esquerda */}
          <div
            className="absolute -top-20 left-[38%] h-[580px] w-[380px] -translate-x-1/2 origin-top rotate-[6deg] blur-[58px]"
            style={{
              background:
                "radial-gradient(ellipse 44% 95% at 50% 0%, rgba(255,235,168,0.38) 0%, rgba(212,175,55,0.18) 44%, rgba(212,175,55,0.05) 75%, rgba(212,175,55,0) 100%)",
            }}
          />
          <div className="absolute -top-3 left-[38%] h-9 w-32 -translate-x-1/2 rounded-full bg-[#fcf6ba]/50 blur-xl" />

          {/* Feixe esfumaçado 3 — Centro-direita */}
          <div
            className="absolute -top-20 left-[63%] h-[580px] w-[380px] -translate-x-1/2 origin-top -rotate-[7deg] blur-[58px]"
            style={{
              background:
                "radial-gradient(ellipse 44% 95% at 50% 0%, rgba(255,235,168,0.35) 0%, rgba(212,175,55,0.16) 44%, rgba(212,175,55,0.04) 75%, rgba(212,175,55,0) 100%)",
            }}
          />
          <div className="absolute -top-3 left-[63%] h-9 w-32 -translate-x-1/2 rounded-full bg-[#fcf6ba]/45 blur-xl" />

          {/* Feixe esfumaçado 4 — Direita */}
          <div
            className="absolute -top-20 left-[86%] h-[540px] w-[340px] -translate-x-1/2 origin-top -rotate-[16deg] blur-[54px]"
            style={{
              background:
                "radial-gradient(ellipse 42% 95% at 50% 0%, rgba(252,246,186,0.32) 0%, rgba(212,175,55,0.14) 42%, rgba(212,175,55,0.03) 72%, rgba(212,175,55,0) 100%)",
            }}
          />
          <div className="absolute -top-3 left-[86%] h-8 w-28 -translate-x-1/2 rounded-full bg-[#fcf6ba]/40 blur-xl" />
        </div>

        <div className="relative mx-auto flex min-h-[600px] max-w-7xl items-center px-4 py-20 sm:px-6 md:min-h-[660px] md:py-28 lg:min-h-[700px] lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-[2px] border border-gold/45 bg-stage/60 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-gold-light uppercase backdrop-blur-xs">
              <Globe2 className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.coverage}</span>
            </div>

            <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-gold uppercase">
              {SITE_CONFIG.tagline}
            </p>

            <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.05] tracking-tight text-ivory drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-[4.35rem]">
              Clássicos elegantes que transformam o receptivo em{" "}
              <span className="italic text-gold-light">grande pista</span>.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/88 drop-shadow-[0_1px_10px_rgba(0,0,0,0.75)] sm:text-lg">
              Gabriel Locher apresenta um espetáculo contínuo de até duas horas —
              geralmente sem intervalo — que começa suave na chegada dos convidados,
              aquece o jantar e entrega a pista cheia para a próxima atração.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/orcamento"
                className="btn-dourado inline-flex items-center justify-center gap-2 rounded-[2px] px-7 py-4 text-sm tracking-wide"
              >
                <span>Pedir orçamento sob medida</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="#video-impacto"
                className="btn-dourado-outline inline-flex items-center justify-center gap-2.5 rounded-[2px] px-7 py-4 text-sm backdrop-blur-xs"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Assistir ao show</span>
              </a>
            </div>

            <p className="mt-6 text-xs tracking-wide text-ivory/70">
              Casamentos • Eventos Corporativos • Aniversários Adultos &amp; Bodas • 4
              formatos musicais
            </p>
          </div>
        </div>

        {/* Faixa de credibilidade */}
        <div className="relative border-t border-white/10 bg-stage-elevated/92 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ivory">Formado pela USP</p>
                <p className="text-xs text-ivory/60">Música, óperas, orquestras e SESC</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ivory">Até 2h sem intervalo</p>
                <p className="text-xs text-ivory/60">Ritmo contínuo do receptivo à pista</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Music2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ivory">4 formatos sob medida</p>
                <p className="text-xs text-ivory/60">Do Solo à Banda com trio de metais</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ivory">Atuação nacional</p>
                <p className="text-xs text-ivory/60">Atendemos eventos em todo o Brasil</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROPOSTA CENTRAL — CURVA DO SHOW (CLARO EDITORIAL) */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              A dinâmica do espetáculo
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
              Um show pensado para conduzir a noite com naturalidade.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Em vez de quebrar o clima da festa, a apresentação acompanha o ritmo dos
              convidados — unindo gerações com clássicos internacionais e brasileiros
              curados para emocionar e fazer dançar.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Receptivo elegante",
                text: "Volume confortável e clima acolhedor na chegada dos convidados, permitindo conversa fluida enquanto a atmosfera sofisticada toma conta do espaço.",
              },
              {
                step: "02",
                title: "Jantar & aquecimento",
                text: "Clássicos atemporais de jazz, crooners e grandes canções que despertam memória afetiva e envolvem todas as idades da mesa ao palco.",
              },
              {
                step: "03",
                title: "Abertura de pista",
                text: "A energia cresce gradualmente até levantar o salão — entregando a pista cheia e aquecida para o DJ ou próxima atração da noite.",
              },
            ].map((phase) => (
              <div
                key={phase.step}
                className="rounded-[3px] border border-ink/10 bg-linen/70 p-8"
              >
                <span className="font-serif text-3xl font-medium text-gold-dark">
                  {phase.step}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                  {phase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {phase.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VÍDEO DE IMPACTO (ESCURO / PALCO) */}
      <section id="video-impacto" className="bg-stage py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                Sinta o clima ao vivo
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ivory sm:text-5xl">
                Presença de palco, arranjos impecáveis e energia de grande baile.
              </h2>
            </div>
            <Link
              href="/formatos"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-light transition-colors hover:text-ivory"
            >
              <span>Ver vídeos e playlists por formato</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <MediaPlaceholder
              kind="video"
              aspect="16:9"
              theme="dark"
              label="Vídeo Principal de Impacto (YouTube / Vimeo)"
              note="Estreia com o vídeo atual do Gabriel e recebe o novo vídeo oficial de 'De Volta aos Grandes Bailes' assim que a edição finalizar."
            />
          </div>
        </div>
      </section>

      {/* 4. TIPOS DE EVENTO ATENDIDOS (CLARO EDITORIAL) */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Eventos atendidos
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              A trilha sonora certa para cada celebração.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {EVENT_TYPES.map((event) => (
              <article
                key={event.href}
                className="group flex flex-col overflow-hidden rounded-[3px] border border-ink/10 bg-white shadow-xs transition-all hover:border-gold-dark/50 hover:shadow-md"
              >
                <div className="p-3 pb-0">
                  <MediaPlaceholder
                    kind="image"
                    aspect="3:2"
                    theme="light"
                    label={event.title}
                    note={event.mediaNote}
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                    {event.eyebrow}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-ink">
                    {event.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {event.description}
                  </p>
                  <Link
                    href={event.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-gold-dark"
                  >
                    <span>Saiba como funciona</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESUMO DOS QUATRO FORMATOS (LINHO + DESTAQUE ESCURO NA BANDA) */}
      <section className="border-y border-ink/8 bg-linen py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Quatro formatos musicais
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Do intimista à banda completa com trio de metais.
              </h2>
              <p className="mt-4 text-base text-ink-muted">
                Cada formato possui página própria com vídeo, formação exata, repertório,
                playlist no Spotify e playlist do show no YouTube.
              </p>
            </div>

            <Link
              href="/formatos"
              className="btn-dourado inline-flex items-center gap-2 rounded-[2px] px-6 py-3 text-sm"
            >
              <span>Comparar os 4 formatos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SHOW_FORMATS.map((format) => {
              const isFeatured = Boolean(format.featured);
              return (
                <article
                  key={format.slug}
                  className={`flex flex-col rounded-[3px] border p-6 transition-all ${
                    isFeatured
                      ? "border-gold/45 bg-stage text-ivory shadow-lg"
                      : "border-ink/10 bg-white text-ink hover:border-gold-dark/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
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
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium leading-snug">
                    {format.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isFeatured ? "text-gold-light" : "text-gold-dark"
                    }`}
                  >
                    {format.subtitle}
                  </p>

                  <p
                    className={`mt-4 flex-1 text-sm leading-relaxed ${
                      isFeatured ? "text-ivory/75" : "text-ink-muted"
                    }`}
                  >
                    {format.summary}
                  </p>

                  <div
                    className={`mt-5 border-t pt-4 text-xs ${
                      isFeatured
                        ? "border-white/10 text-ivory/65"
                        : "border-ink/8 text-ink-muted"
                    }`}
                  >
                    <p>
                      <strong className={isFeatured ? "text-ivory" : "text-ink"}>
                        Duração:
                      </strong>{" "}
                      {format.duration}
                    </p>
                  </div>

                  <Link
                    href={`/formatos/${format.slug}`}
                    className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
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

      {/* 6. DEPOIMENTOS (CLARO EDITORIAL) */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Quem já contratou
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                A experiência nas palavras de noivos, empresas e famílias.
              </h2>
            </div>

            <Link
              href="/depoimentos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-gold-dark"
            >
              <span>Ver todos os depoimentos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOME_TESTIMONIALS.map((item, idx) => (
              <figure
                key={idx}
                className="flex flex-col justify-between rounded-[3px] border border-ink/10 bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-gold-dark/60" />
                    <span className="rounded-[2px] bg-linen px-3 py-1 text-[11px] font-medium text-ink-muted">
                      {item.category}
                    </span>
                  </div>
                  <blockquote className="mt-5 text-sm leading-relaxed text-ink-muted">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-ink/8 pt-4">
                  <p className="text-sm font-semibold text-ink">{item.author}</p>
                  <p className="text-xs text-ink-muted">{item.context}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PERGUNTAS FREQUENTES — OTIMIZADO PARA AEO / GEO */}
      <section className="border-t border-ink/8 bg-linen/60 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Dúvidas frequentes
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              Informações essenciais antes de pedir sua proposta.
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {HOME_FAQS.map((faq) => (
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

      {/* 8. CTA FINAL DE CONVERSÃO (ESCURO / OURO CHAMPANHE) */}
      <section className="relative overflow-hidden bg-stage py-20 text-ivory sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,162,88,0.16),transparent_60%)]"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-[2px] border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-gold-light uppercase">
            {SITE_CONFIG.coverage}
          </span>

          <h2 className="mt-6 font-serif text-4xl font-medium leading-tight text-ivory sm:text-5xl">
            Vamos desenhar a música ideal para o seu evento?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/75">
            Conte a data, a cidade, o tipo de evento e o número estimado de convidados.
            Montamos uma proposta sob medida com o formato mais indicado para a sua
            noite.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/orcamento"
              className="btn-dourado inline-flex w-full items-center justify-center gap-2 rounded-[2px] px-8 py-4 text-sm tracking-wide sm:w-auto"
            >
              <span>Pedir orçamento agora</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dourado-outline inline-flex w-full items-center justify-center gap-2 rounded-[2px] px-8 py-4 text-sm sm:w-auto"
            >
              <span>Falar pelo WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
