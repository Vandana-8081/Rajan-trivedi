import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/blogs/BlogArticle";
import { blogAuthor, blogPosts } from "@/data/blogs";
import { getRequestLang, hindiPath, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return blogPosts.find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  if (!post) return {};

  const lang = await getRequestLang();
  const { title, excerpt } = post[lang];
  const path = `/blogs/${post.slug}`;
  const url = lang === "hi" ? hindiPath(path) : path;

  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description: excerpt,
    alternates: { canonical: url, languages: { en: path, hi: hindiPath(path), "x-default": path } },
    // Drafts stay out of search results until they are approved
    ...(post.draft && { robots: { index: false, follow: false } }),
    // Social sites cannot show the SVG illustrations, so the site's own share image is used
    openGraph: { title, description: excerpt, url, siteName: SITE_NAME, type: "article", publishedTime: post.date, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description: excerpt, images: [OG_IMAGE.url] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();

  const lang = await getRequestLang();
  const url = `${SITE_URL}/blogs/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post[lang].title,
    description: post[lang].excerpt,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    datePublished: post.date,
    author: { "@type": "Organization", name: blogAuthor.en },
    mainEntityOfPage: url,
    inLanguage: lang,
  };

  return (
    <>
      {!post.draft && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <BlogArticle post={post} url={url} />
    </>
  );
}
