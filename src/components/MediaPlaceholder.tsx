import { Camera, Play } from "lucide-react";

type MediaPlaceholderProps = {
  kind?: "image" | "video";
  label: string;
  note: string;
  aspect?: "16:9" | "4:3" | "4:5" | "3:2";
  theme?: "dark" | "light";
  className?: string;
};

const ASPECT_CLASSES: Record<NonNullable<MediaPlaceholderProps["aspect"]>, string> = {
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "4:5": "aspect-[4/5]",
  "3:2": "aspect-[3/2]",
};

export function MediaPlaceholder({
  kind = "image",
  label,
  note,
  aspect = "4:3",
  theme = "dark",
  className = "",
}: MediaPlaceholderProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`relative overflow-hidden rounded-[3px] border ${
        isDark
          ? "border-gold/25 bg-gradient-to-br from-[#191920] via-[#111116] to-[#0b0b0e] text-ivory"
          : "border-ink/10 bg-gradient-to-br from-[#ede6d8] via-[#f5f0e6] to-[#e7decb] text-ink"
      } ${ASPECT_CLASSES[aspect]} ${className}`}
    >
      {/* Textura sutil de holofote */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? "bg-[radial-gradient(circle_at_30%_20%,rgba(200,162,88,0.18),transparent_55%)]"
            : "bg-[radial-gradient(circle_at_30%_20%,rgba(148,113,45,0.14),transparent_55%)]"
        }`}
      />

      <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-[2px] border ${
            isDark
              ? "border-gold/40 bg-gold/10 text-gold-light"
              : "border-gold-dark/30 bg-gold-dark/10 text-gold-dark"
          }`}
        >
          {kind === "video" ? (
            <Play className="h-5 w-5 translate-x-0.5" />
          ) : (
            <Camera className="h-5 w-5" />
          )}
        </div>

        <span
          className={`mt-4 text-[11px] font-semibold tracking-[0.2em] uppercase ${
            isDark ? "text-gold-light" : "text-gold-dark"
          }`}
        >
          {label} • {aspect}
        </span>

        <p
          className={`mt-2 max-w-sm text-xs leading-relaxed ${
            isDark ? "text-ivory/65" : "text-ink-muted"
          }`}
        >
          {note}
        </p>
      </div>
    </div>
  );
}
