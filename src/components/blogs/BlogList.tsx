"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/home/motion";
import { blogFocus, blogPosts, TopicId, topics } from "@/data/blogs";
import BlogCard from "./BlogCard";
import { blogHref, byNewest, metaLine, topicName } from "./shared";

const PAGE_SIZE = 6;

export default function BlogList() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const posts = [...blogPosts].sort(byNewest);
  const needle = query.trim().toLowerCase();
  const filtering = needle !== "" || topic !== "all";
  // The large article is shown only while nothing is being searched or filtered
  const featured = filtering ? undefined : (posts.find((p) => p.featured) ?? posts[0]);
  const matches = posts.filter(
    (p) =>
      p !== featured &&
      (topic === "all" || p.topic === topic) &&
      (!needle || [p[lang].title, p[lang].excerpt, ...p[lang].body, topicName(p, lang)].join(" ").toLowerCase().includes(needle)),
  );

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors ${
      active ? "border-sp-red bg-sp-red text-white" : "border-line bg-white text-ink-soft hover:border-sp-red hover:text-sp-red"
    }`;

  return (
    <div className="surface-ivory">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h1 className="font-serif text-4xl text-ink sm:text-5xl">{blogFocus[lang]}</h1>

        <label className="relative mt-8 block max-w-md">
          <span className="sr-only">{isEn ? "Search articles" : "लेख खोजें"}</span>
          <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(PAGE_SIZE);
            }}
            placeholder={isEn ? "Search articles" : "लेख खोजें"}
            className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm text-ink focus:border-sp-red focus:outline-none"
          />
        </label>

        <div role="group" aria-label={isEn ? "Filter by topic" : "विषय चुनें"} className="mt-4 flex flex-wrap gap-2">
          {[{ id: "all" as const, hi: "सभी", en: "All" }, ...topics].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={topic === item.id}
              onClick={() => {
                setTopic(item.id);
                setLimit(PAGE_SIZE);
              }}
              className={chip(topic === item.id)}
            >
              {item[lang]}
            </button>
          ))}
        </div>

        {featured && (
          <Reveal className="mt-10">
            <article className="group relative grid overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl lg:grid-cols-2">
              <div className="aspect-[16/10] overflow-hidden bg-cream lg:aspect-auto lg:min-h-[360px]">
                <img src={featured.cover} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <p className="!text-left text-sm text-muted">
                  {metaLine(featured, lang)}
                </p>
                <h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
                  <Link href={blogHref(lang, featured.slug)} className="after:absolute after:inset-0 group-hover:text-sp-red transition-colors">
                    {featured[lang].title}
                  </Link>
                </h2>
                <p className="mt-4 !text-left leading-8 text-ink-soft">{featured[lang].excerpt}</p>
                <span aria-hidden="true" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-sp-red">
                  {isEn ? "Read More" : "और पढ़ें"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          </Reveal>
        )}

        {matches.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matches.slice(0, limit).map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 100}>
                <BlogCard post={post} lang={lang} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-10 !text-center text-ink-soft">{isEn ? "No articles found." : "कोई लेख नहीं मिला।"}</p>
        )}

        {matches.length > limit && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setLimit(limit + PAGE_SIZE)}
              className="rounded-full bg-sp-red px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-sp-red-dark"
            >
              {isEn ? "Load More" : "और लेख दिखाएँ"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
