import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Headphones,
  Sliders,
  Users,
  Youtube,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { VideoEmbed } from "@/components/VideoEmbed";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaBanner } from "@/components/CtaBanner";
import {
  buildWhatsAppUrl,
  getFormatBySlug,
  SHOW_FORMATS,
  SITE_CONFIG,
} from "@/data/site";
import { getBreadcrumbJsonLd, getServiceJsonLd } from "@/lib/schema";
import { getSiteVideos } from "@/lib/videos";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SHOW_FORMATS.map((format) => ({ slug: format.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const format = getFormatBySlug(slug);
  if (!format) return {};

  return {
    title: `${format.shortName} — Formato de Show`,
    description: `${format.formation}. ${format.summary} Duração: ${format.duration}. Ideal para: ${format.idealFor}.`,
    alternates: { canonical: `${SITE_CONFIG.url}/formatos/${format.slug}` },
  };
}

export default async function FormatDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const format = getFormatBySlug(slug);

  if (!format) {
    notFound();
  }

  const siteVideos = await getSiteVideos();
  const sheetMedia = siteVideos[format.slug];
  const videoUrl = sheetMedia?.url_video;
  const spotifyUrl = sheetMedia?.playlist_spotify || format.spotifyUrl;
  const youtubePlaylistUrl =
    sheetMedia?.playlist_youtube || format.youtubePlaylistUrl;

  const otherFormats = SHOW_FORMATS.filter((f) => f.slug !== format.slug);
  const whatsappMsg = `Olá! Vi o formato "${format.name}" no site do Gabriel Locher e gostaria de solicitar um orçamento para meu evento.`;

  const serviceSchema = getServiceJsonLd({
    name: `Show ${format.name} — Gabriel Locher`,
    description: `${format.formation}. ${format.description}`,
    path: `/formatos/${format.slug}`,
    serviceType: `Show musical formato ${format.name}`,
  });

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Formatos", path: "/formatos" },
    { name: format.name, path: `/formatos/${format.slug}` },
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
        eyebrow={`Formato • ${format.scale}`}
        title={format.name}
        highlight={format.featured ? "— Banda Completa" : undefined}
        description={format.description}
        ctaLabel={`Pedir orçamento — ${format.name}`}
        ctaHref={`/orcamento?formato=${format.slug}`}
        secondaryLabel="Assistir ao vídeo do formato"
        secondaryHref="#video-formato"
      />

      {/* RESUMO TÉCNICO + FOTO */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/formatos"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-muted uppercase transition-colors hover:text-gold-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar para todos os formatos</span>
          </Link>

          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MediaPlaceholder
                kind="image"
                aspect="4:3"
                theme="light"
                label={`Foto — ${format.name}`}
                note={format.mediaNote}
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-dark uppercase">
                    <Users className="h-4 w-4" />
                    <span>Formação exata</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {format.formation}
                  </p>
                </div>

                <div className="rounded-[3px] border border-ink/10 bg-linen/70 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-dark uppercase">
                    <Clock className="h-4 w-4" />
                    <span>Duração</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-ink">{format.duration}</p>
                </div>
              </div>

              <div className="rounded-[3px] border border-ink/10 bg-white p-6">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  Para quais eventos e tamanhos funciona
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  <strong>Ocasiões:</strong> {format.idealFor}.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  <strong>Porte sugerido:</strong> {format.idealSize}.
                </p>
              </div>

              <div className="rounded-[3px] border border-ink/10 bg-white p-6">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  O que vem no show
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {format.whatsIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[3px] border border-gold-dark/30 bg-linen/70 p-6">
                <div className="flex items-start gap-3">
                  <Sliders className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink">
                      Estrutura técnica
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {format.structureNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VÍDEO DO FORMATO (ESCURO) */}
      <section id="video-formato" className="bg-stage py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
              Vídeo ao vivo
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ivory sm:text-5xl">
              Assista ao formato {format.name} no palco.
            </h2>
          </div>

          <div className="mt-10">
            <VideoEmbed
              url={videoUrl}
              title={`Gabriel Locher — Formato ${format.name}`}
              placeholderLabel={`Vídeo — ${format.name}`}
              placeholderNote={format.videoNote}
              theme="dark"
            />
          </div>
        </div>
      </section>

      {/* REPERTÓRIO + PLAYLISTS SPOTIFY E YOUTUBE */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
                Repertório e playlists
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                O clima musical deste formato.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {format.repertoireSummary}
              </p>

              <ul className="mt-6 space-y-3">
                {format.repertoireHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-ink-muted">
                * O repertório é curado por Gabriel Locher. Preferências dos contratantes
                são alinhadas previamente a partir das músicas já ensaiadas pela banda.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-5">
              {/* Card Spotify */}
              <div className="rounded-[3px] border border-ink/10 bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[2px] bg-stage text-gold-light">
                    <Headphones className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-ink">
                      Playlist no Spotify
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Referências do repertório de {format.name}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-ink-muted">
                  Ouça a seleção de músicas que representam o clima e a elegância deste
                  formato.
                </p>
                <a
                  href={spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dourado mt-5 inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
                >
                  <span>Ouvir playlist no Spotify</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Card YouTube */}
              <div className="rounded-[3px] border border-ink/10 bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[2px] bg-stage text-gold-light">
                    <Youtube className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-ink">
                      Playlist do show no YouTube
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Trechos e apresentações ao vivo
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-ink-muted">
                  Assista a mais vídeos de apresentações para sentir a energia ao vivo no
                  palco.
                </p>
                <a
                  href={youtubePlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dourado mt-5 inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
                >
                  <span>Assistir no YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUTROS FORMATOS */}
      <section className="border-t border-ink/8 bg-linen py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-medium text-ink">
            Conheça também os outros formatos
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherFormats.map((other) => (
              <Link
                key={other.slug}
                href={`/formatos/${other.slug}`}
                className="group rounded-[3px] border border-ink/10 bg-white p-6 transition-colors hover:border-gold-dark/50"
              >
                <p className="text-[11px] font-semibold tracking-wider text-gold-dark uppercase">
                  {other.scale} • {other.musiciansCount}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-ink group-hover:text-gold-dark">
                  {other.name}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{other.subtitle}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink group-hover:text-gold-dark">
                  <span>Ver formato</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection
        eyebrow="Depoimentos"
        title="O que dizem quem já contratou."
        background="ivory"
        borderTop
      />

      <CtaBanner
        title={`Quer levar o formato ${format.name} para o seu evento?`}
        description="Envie a data, a cidade e o número estimado de convidados. Montamos uma proposta personalizada para este formato."
        ctaLabel={`Pedir orçamento — ${format.name}`}
        ctaHref={`/orcamento?formato=${format.slug}`}
        whatsappMessage={whatsappMsg}
      />

      {/* Link oculto apenas para garantir uso da helper se necessário */}
      <span className="sr-only">{buildWhatsAppUrl(whatsappMsg)}</span>
    </>
  );
}
