import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { getEmbedUrl } from "@/lib/videos";

type VideoEmbedProps = {
  url?: string;
  title: string;
  placeholderLabel: string;
  placeholderNote: string;
  theme?: "dark" | "light";
};

export function VideoEmbed({
  url,
  title,
  placeholderLabel,
  placeholderNote,
  theme = "dark",
}: VideoEmbedProps) {
  const embedUrl = getEmbedUrl(url);

  if (!embedUrl) {
    return (
      <MediaPlaceholder
        kind="video"
        aspect="16:9"
        theme={theme}
        label={placeholderLabel}
        note={placeholderNote}
      />
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[3px] border border-gold/30 bg-black shadow-2xl">
      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}
