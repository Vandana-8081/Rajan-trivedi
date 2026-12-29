"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Link2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/home/motion";
import { blogAuthor, blogCategory, BlogPost, blogPosts } from "@/data/blogs";
import BlogCard from "./BlogCard";
import { blogHref, byNewest, formatDate, readingMinutes, topicName } from "./shared";

// Turns the simple line format of data/blogs.ts into headings, lists and paragraphs
function Body({ lines }: { lines: string[] }) {
  const blocks: React.ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="list-disc space-y-2 pl-6 leading-8 text-ink-soft marker:text-sp-red">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>,
    );
    items = [];
  };

  for (const line of lines) {
    if (line.startsWith("- ")) {
      items.push(line.slice(2));
      continue;
    }
    flush();
    blocks.push(
      line.startsWith("## ") ? (
        <h2 key={line} className="pt-4 font-serif text-2xl text-ink sm:text-3xl">{line.slice(3)}</h2>
      ) : (
        <p key={line} className="leading-8 text-ink-soft">{line}</p>
      ),
    );
  }
  flush();

  return <div className="space-y-4">{blocks}</div>;
}

export default function BlogArticle({ post, url }: { post: BlogPost; url: string }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [copied, setCopied] = useState(false);
  const text = post[lang];
  const shareUrl = lang === "hi" ? `${url}?lang=hi` : url;
  const u = encodeURIComponent(shareUrl);
  const t = encodeURIComponent(text.title);

  // Same topic first, then the newest of the rest
  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.topic === post.topic) - Number(a.topic === post.topic) || byNewest(a, b))
    .slice(0, 3);

  const share = [
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  ];
  const pill = "inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-soft transition-colors hover:border-sp-red hover:text-sp-red";

  return (
    <div className="surface-ivory">
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Link href={blogHref(lang)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-sp-red hover:underline">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          {isEn ? "Back to Blogs" : "सभी लेख"}
        </Link>
        <h1 className="mt-6 font-serif text-3xl text-ink sm:text-5xl">{text.title}</h1>
        <p className="mt-4 !text-left text-sm text-muted">
          {blogAuthor[lang]} · {post.date && `${formatDate(post.date, lang)} · `}
          {isEn ? `${readingMinutes(text.body)} min read` : `पढ़ने का समय ${readingMinutes(text.body)} मिनट`} · {blogCategory[lang]} · {topicName(post, lang)}
        </p>
        <img src={post.cover} alt={text.title} className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover shadow-lg" />
        <div className="mt-8">
          <Body lines={text.body} />
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6">
          <span className="mr-1 text-sm font-semibold text-ink">{isEn ? "Share" : "साझा करें"}</span>
          {share.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={pill}>
              {s.name}
            </a>
          ))}
          <button
            type="button"
            onClick={() =>
              navigator.clipboard?.writeText(shareUrl).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              })
            }
            className={pill}
          >
            {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Link2 aria-hidden="true" className="h-4 w-4" />}
            {copied ? (isEn ? "Copied" : "कॉपी हो गया") : isEn ? "Copy link" : "लिंक कॉपी करें"}
          </button>
        </div>
      </article>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl text-ink">{isEn ? "Related articles" : "संबंधित लेख"}</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <BlogCard post={p} lang={lang} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
