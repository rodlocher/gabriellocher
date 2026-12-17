export type SheetVideoEntry = {
  chave: string;
  local?: string;
  url_video?: string;
  playlist_spotify?: string;
  playlist_youtube?: string;
};

export type SiteVideosMap = Record<string, SheetVideoEntry>;

type AppsScriptPayload = {
  videos?: SiteVideosMap;
};

export async function getSiteVideos(): Promise<SiteVideosMap> {
  const endpoint = process.env.GOOGLE_SHEETS_TESTIMONIALS_URL?.trim();
  if (!endpoint) return {};

  try {
    const isDev = process.env.NODE_ENV === "development";
    const response = await fetch(endpoint, {
      ...(isDev ? { cache: "no-store" } : { next: { revalidate: 60 } }),
      redirect: "follow",
    });

    if (!response.ok) return {};

    const payload = (await response.json()) as AppsScriptPayload;
    if (!payload?.videos || typeof payload.videos !== "object") {
      return {};
    }

    return payload.videos;
  } catch {
    return {};
  }
}

export function getEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    // YouTube: youtube.com/watch?v=ID, /shorts/ID, /embed/ID, youtu.be/ID
    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id
        ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`
        : null;
    }

    if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
      const vParam = parsed.searchParams.get("v");
      if (vParam) {
        return `https://www.youtube-nocookie.com/embed/${vParam}?rel=0&modestbranding=1`;
      }
      const segments = parsed.pathname.split("/").filter(Boolean);
      if (
        (segments[0] === "embed" || segments[0] === "shorts" || segments[0] === "live") &&
        segments[1]
      ) {
        return `https://www.youtube-nocookie.com/embed/${segments[1]}?rel=0&modestbranding=1`;
      }
    }

    // Vimeo: vimeo.com/123456789
    if (host.includes("vimeo.com")) {
      const segments = parsed.pathname.split("/").filter(Boolean);
      const numericId = segments.find((seg) => /^\d+$/.test(seg));
      if (numericId) {
        return `https://player.vimeo.com/video/${numericId}?title=0&byline=0&portrait=0`;
      }
    }
  } catch {
    return null;
  }

  return null;
}
