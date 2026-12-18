import { HOME_TESTIMONIALS } from "@/data/site";

export type TestimonialItem = {
  id: string;
  data: string;
  foto_url?: string;
  depoimento: string;
  contexto: string;
  autor: string;
  estrelas: number;
  origem: string;
  categoria: string;
  destaque_home: boolean;
  publicado: boolean;
};

type AppsScriptResponse = {
  ok?: boolean;
  items?: Array<{
    id?: string;
    data?: string;
    foto_url?: string;
    depoimento?: string;
    contexto?: string;
    autor?: string;
    estrelas?: number;
    origem?: string;
    categoria?: string;
    destaque_home?: boolean;
    publicado?: boolean;
  }>;
};

const FALLBACK_TESTIMONIALS: TestimonialItem[] = HOME_TESTIMONIALS.map((item, idx) => ({
  id: `fallback-${idx + 1}`,
  data: "",
  foto_url: "",
  depoimento: item.quote,
  contexto: item.context,
  autor: item.author,
  estrelas: 5,
  origem: "WhatsApp",
  categoria: item.category,
  destaque_home: true,
  publicado: true,
}));

export async function getTestimonials(): Promise<{
  items: TestimonialItem[];
  source: "sheets" | "fallback";
}> {
  const endpoint = process.env.GOOGLE_SHEETS_TESTIMONIALS_URL?.trim();

  if (!endpoint) {
    return { items: FALLBACK_TESTIMONIALS, source: "fallback" };
  }

  try {
    const isDev = process.env.NODE_ENV === "development";
    const response = await fetch(endpoint, {
      ...(isDev ? { cache: "no-store" } : { next: { revalidate: 60 } }),
      redirect: "follow",
    });

    if (!response.ok) {
      return { items: FALLBACK_TESTIMONIALS, source: "fallback" };
    }

    const payload = (await response.json()) as AppsScriptResponse;

    if (!payload?.items || !Array.isArray(payload.items) || payload.items.length === 0) {
      return { items: FALLBACK_TESTIMONIALS, source: "fallback" };
    }

    const normalized: TestimonialItem[] = payload.items
      .filter((item) => item && item.depoimento && item.publicado !== false)
      .map((item, index) => ({
        id: item.id || `remote-${index + 1}`,
        data: item.data || "",
        foto_url: item.foto_url || "",
        depoimento: String(item.depoimento).trim(),
        contexto: String(item.contexto || "").trim(),
        autor: String(item.autor || "Cliente").trim(),
        estrelas:
          typeof item.estrelas === "number" && item.estrelas >= 1 && item.estrelas <= 5
            ? Math.round(item.estrelas)
            : 5,
        origem: String(item.origem || "WhatsApp").trim(),
        categoria: String(item.categoria || "Evento").trim(),
        destaque_home: Boolean(item.destaque_home),
        publicado: true,
      }));

    if (normalized.length === 0) {
      return { items: FALLBACK_TESTIMONIALS, source: "fallback" };
    }

    return { items: normalized, source: "sheets" };
  } catch {
    return { items: FALLBACK_TESTIMONIALS, source: "fallback" };
  }
}

export function filterTestimonialsByCategory(
  items: TestimonialItem[],
  keywords: string[]
): TestimonialItem[] {
  const lowerKeywords = keywords.map((k) => k.toLowerCase());
  const matched = items.filter((item) => {
    const cat = item.categoria.toLowerCase();
    const ctx = item.contexto.toLowerCase();
    return lowerKeywords.some((kw) => cat.includes(kw) || ctx.includes(kw));
  });
  return matched.length >= 4 ? matched : items;
}
