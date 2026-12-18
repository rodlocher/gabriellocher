import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RandomTestimonialsGrid } from "@/components/TestimonialsGrid";
import {
  filterTestimonialsByCategory,
  getTestimonials,
} from "@/lib/testimonials";

type TestimonialsSectionProps = {
  eyebrow?: string;
  title?: string;
  categoryKeywords?: string[];
  featuredOnly?: boolean;
  background?: "ivory" | "linen";
  borderTop?: boolean;
};

export async function TestimonialsSection({
  eyebrow = "Quem já contratou",
  title = "A experiência nas palavras de noivos, empresas e famílias.",
  categoryKeywords,
  featuredOnly = false,
  background = "ivory",
  borderTop = false,
}: TestimonialsSectionProps) {
  const { items: allItems } = await getTestimonials();

  let pool = allItems;
  if (featuredOnly) {
    const featured = allItems.filter((item) => item.destaque_home);
    pool = featured.length >= 4 ? featured : allItems;
  } else if (categoryKeywords && categoryKeywords.length > 0) {
    const matched = filterTestimonialsByCategory(allItems, categoryKeywords);
    pool = matched.length >= 4 ? matched : allItems;
  }

  const bgClass = background === "linen" ? "bg-linen/60" : "bg-ivory";
  const borderClass = borderTop ? "border-t border-ink/8" : "";

  return (
    <section className={`${borderClass} ${bgClass} py-20 sm:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
              {title}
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

        <RandomTestimonialsGrid items={pool} count={4} />
      </div>
    </section>
  );
}
