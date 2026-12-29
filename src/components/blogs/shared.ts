import { BlogPost, topics } from "@/data/blogs";

export const blogHref = (lang: "hi" | "en", slug?: string) =>
  `/blogs${slug ? `/${slug}` : ""}${lang === "hi" ? "?lang=hi" : ""}`;

export const formatDate = (date: string, lang: "hi" | "en") =>
  new Date(date).toLocaleDateString(lang === "en" ? "en-IN" : "hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const topicName = (post: BlogPost, lang: "hi" | "en") => topics.find((t) => t.id === post.topic)![lang];

// Publication date and topic. An article without a date shows only its topic.
export const metaLine = (post: BlogPost, lang: "hi" | "en") =>
  [post.date && formatDate(post.date, lang), topicName(post, lang)].filter(Boolean).join(" · ");

export const byNewest = (a: BlogPost, b: BlogPost) => (b.date ?? "").localeCompare(a.date ?? "");

export const readingMinutes = (body: string[]) => Math.max(1, Math.round(body.join(" ").split(/\s+/).length / 180));
