import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogPost } from "@/data/blogs";
import { blogHref, metaLine } from "./shared";

export default function BlogCard({ post, lang }: { post: BlogPost; lang: "hi" | "en" }) {
  const text = post[lang];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="aspect-[16/10] overflow-hidden bg-cream">
        <img src={post.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="!text-left text-xs text-muted">
          {metaLine(post, lang)}
        </p>
        <h2 className="mt-2 font-serif text-2xl text-ink">
          {/* The stretched link makes the whole card clickable */}
          <Link href={blogHref(lang, post.slug)} className="after:absolute after:inset-0 group-hover:text-sp-red transition-colors">
            {text.title}
          </Link>
        </h2>
        <p className="mt-3 !text-left text-sm leading-7 text-ink-soft">{text.excerpt}</p>
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-sp-red">
          {lang === "en" ? "Read More" : "और पढ़ें"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
