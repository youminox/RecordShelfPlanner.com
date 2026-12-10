import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({
    cluster: a.cluster,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) {
    return { title: "Guide Not Found" };
  }

  const canonical = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const ogImages =
    article.type === "transactional" && article.imagePath
      ? [
          {
            url: `${SITE_URL}${article.imagePath}`,
            width: article.imageWidth || 960,
            height: article.imageHeight || 640,
            alt: article.imageAlt || article.title,
          },
        ]
      : undefined;

  return {
    title: { absolute: article.title },
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: SITE_DOMAIN,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: ogImages,
    },
    twitter: {
      card: ogImages ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
      images: ogImages ? [ogImages[0].url] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) {
    notFound();
  }
  return <ArticleLayout article={article} />;
}
