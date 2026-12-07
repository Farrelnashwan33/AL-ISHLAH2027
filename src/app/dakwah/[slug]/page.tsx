import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { AnimatedCard } from "@/components/global/AnimatedCard";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ImageReveal } from "@/components/global/ImageReveal";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { Hero3D } from "@/components/three/Hero3D";
import { getArticleBySlug, getArticles } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getArticleBySlug(slug),
    getArticles(),
  ]);

  if (!article) {
    notFound();
  }

  const related = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const paragraphs = article.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div>
      <Hero3D
        variant="dakwah"
        compact
        kicker={`${article.category} • ${article.published_at} • ${article.author}`}
        title={article.title}
        subtitle={article.excerpt}
        actions={[{ label: "Kembali ke Majalah Dakwah", href: "/dakwah" }]}
      />

      <article className="relative z-10 mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">

      {article.cover_image && (
        <div className="my-8">
          <ImageReveal
            src={article.cover_image}
            alt={article.title}
            aspectClass="max-h-[460px]"
            direction="center"
          />
        </div>
      )}

      <ScrollReveal variant="fade-up" className="mt-8 space-y-5 text-base leading-relaxed text-[var(--text-primary)]">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </ScrollReveal>

      {related.length > 0 && (
        <ScrollReveal variant="stagger" className="mt-16 border-t border-[var(--border-subtle)] pt-10">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            Bacaan Dakwah Lainnya
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <div key={item.id} data-reveal-item>
                <AnimatedCard className="h-full p-4">
                  <Link href={`/dakwah/${item.slug}`} className="block h-full">
                    <span className="text-[11px] font-bold text-[var(--brand-interactive)]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-heading text-sm font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                  </Link>
                </AnimatedCard>
              </div>
            ))}
          </div>
        </ScrollReveal>
      )}

        <div className="mt-14">
          <GlobalCTA
            kicker="Kembali ke Pusat Dakwah"
            title="Temukan Jadwal Kajian & Tulisan Keislaman Lainnya"
            description="Ikuti agenda Majelis Ta'lim rutin atau dukung program dakwah dan pendidikan Al-Qur'an Masjid Al-Ishlah."
            primaryLabel="Kembali ke Majalah Dakwah"
            primaryHref="/dakwah"
            secondaryLabel="Jadwal Shalat & Kajian"
            secondaryHref="/jadwal"
          />
        </div>
        </div>
      </article>
    </div>
  );
}
