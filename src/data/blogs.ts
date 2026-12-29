import socialJustice from "./blog-articles/social-justice";
import pda from "./blog-articles/pda";
import farmers from "./blog-articles/farmers";
import youth from "./blog-articles/youth";
import education from "./blog-articles/education";
import women from "./blog-articles/women";
import health from "./blog-articles/health";
import ruralDevelopment from "./blog-articles/rural-development";

// Each article is a file in ./blog-articles. To add one, copy a file and list it in `blogPosts` below.
// In `body`, a line starting with "## " is a heading, "- " is a bullet, anything else is a paragraph.
// A `draft` article is hidden from search engines and left out of the sitemap. When it is approved,
// remove `draft` and set `date` to the day it is published.

export type TopicId =
  | "social-justice"
  | "pda"
  | "farmers"
  | "youth"
  | "education"
  | "women"
  | "health"
  | "rural-development";

export const blogFocus = { hi: "सामाजिक मुद्दे और विचार", en: "Social Issues and Ideas" };
export const blogCategory = { hi: "सामाजिक मुद्दे", en: "Social Issues" };
export const blogAuthor = { hi: "टीम राजन त्रिवेदी", en: "Team Rajan Trivedi" };

export const topics: { id: TopicId; hi: string; en: string }[] = [
  { id: "social-justice", hi: "सामाजिक न्याय", en: "Social Justice" },
  { id: "pda", hi: "पीडीए", en: "PDA" },
  { id: "farmers", hi: "किसान", en: "Farmers" },
  { id: "youth", hi: "युवा", en: "Youth" },
  { id: "education", hi: "शिक्षा", en: "Education" },
  { id: "women", hi: "महिला", en: "Women" },
  { id: "health", hi: "स्वास्थ्य", en: "Health" },
  { id: "rural-development", hi: "ग्रामीण विकास", en: "Rural Development" },
];

interface BlogText {
  title: string;
  excerpt: string;
  body: string[];
}

export interface BlogPost {
  slug: string;
  topic: TopicId;
  date?: string; // YYYY-MM-DD, set when the article is published
  draft?: boolean;
  cover: string;
  featured?: boolean;
  hi: BlogText;
  en: BlogText;
}

export const blogPosts: BlogPost[] = [socialJustice, pda, farmers, youth, education, women, health, ruralDevelopment];
