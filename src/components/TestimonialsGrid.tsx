"use client";

import { useEffect, useMemo, useState } from "react";
import { Quote, Star } from "lucide-react";
import type { TestimonialItem } from "@/lib/testimonials";

function pickRandomItems<T>(list: T[], count: number): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

type TestimonialCardProps = {
  item: TestimonialItem;
};

export function TestimonialCard({ item }: TestimonialCardProps) {
  const isGoogle = item.origem.toLowerCase().includes("google");

  return (
    <figure className="flex flex-col justify-between rounded-[3px] border border-ink/10 bg-white p-5 transition-colors hover:border-gold-dark/40">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Quote className="h-5 w-5 shrink-0 text-gold-dark/60" />
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {item.origem && (
              <span
                className={`rounded-[2px] px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${
                  isGoogle
                    ? "bg-gold/15 text-gold-dark"
                    : "bg-linen text-ink-muted"
                }`}
              >
                {isGoogle ? "Google" : item.origem}
              </span>
            )}
            <span className="rounded-[2px] bg-linen px-2 py-0.5 text-[10px] font-medium text-ink-muted">
              {item.categoria}
            </span>
          </div>
        </div>

        {item.estrelas > 0 && (
          <div
            className="mt-3 flex items-center gap-0.5 text-gold-dark"
            aria-label={`${item.estrelas} de 5 estrelas`}
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`h-3 w-3 ${
                  idx < item.estrelas ? "fill-current" : "opacity-25"
                }`}
              />
            ))}
          </div>
        )}

        <blockquote className="mt-3 text-[13px] leading-relaxed text-ink-muted">
          “{item.depoimento}”
        </blockquote>
      </div>

      <figcaption className="mt-5 flex items-center gap-2.5 border-t border-ink/8 pt-3.5">
        {item.foto_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.foto_url}
            alt={item.autor}
            className="h-9 w-9 shrink-0 rounded-[2px] border border-ink/10 object-cover"
          />
        ) : null}
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-ink">{item.autor}</p>
          {item.contexto && (
            <p className="truncate text-[11px] text-ink-muted">{item.contexto}</p>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

type RandomTestimonialsGridProps = {
  items: TestimonialItem[];
  count?: number;
};

/**
 * Exibe até `count` depoimentos (padrão: 4). Se houver mais depoimentos elegíveis
 * que `count`, sorteia os exibidos a cada carregamento no navegador.
 */
export function RandomTestimonialsGrid({
  items,
  count = 4,
}: RandomTestimonialsGridProps) {
  const initialSlice = useMemo(() => items.slice(0, count), [items, count]);
  const [displayed, setDisplayed] = useState<TestimonialItem[]>(initialSlice);

  useEffect(() => {
    if (items.length > count) {
      setDisplayed(pickRandomItems(items, count));
    } else {
      setDisplayed(items);
    }
  }, [items, count]);

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {displayed.map((item) => (
        <TestimonialCard key={item.id} item={item} />
      ))}
    </div>
  );
}

type TestimonialsCatalogProps = {
  items: TestimonialItem[];
};

export function TestimonialsCatalog({ items }: TestimonialsCatalogProps) {
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((i) => i.categoria.trim()).filter(Boolean))
    );
    return ["Todos", ...unique];
  }, [items]);

  const [selected, setSelected] = useState("Todos");

  const filtered = useMemo(() => {
    if (selected === "Todos") return items;
    return items.filter((item) => item.categoria.trim() === selected);
  }, [items, selected]);

  return (
    <div>
      {categories.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-[2px] border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all ${
                  active
                    ? "btn-dourado"
                    : "border-ink/15 bg-white text-ink-muted hover:border-gold-dark/50 hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
