import { NextResponse } from "next/server";
import type { LivePost, SocialFeed } from "@/types/social";

// Meta से नया डेटा हर 5 मिनट में
export const revalidate = 300;

const FB = "https://graph.facebook.com/v23.0";
const IG = "https://graph.instagram.com";

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate } });
    if (!res.ok) {
      // URL में token होता है, इसलिए उसे log नहीं करते
      console.error(`Social feed request failed with status ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch {
    console.error("Social feed request could not be completed");
    return null;
  }
}

type FbPost = { message?: string; story?: string; permalink_url: string; created_time: string; full_picture?: string };
type FbVideo = { title?: string; description?: string; permalink_url: string; created_time: string; picture?: string };
type IgMedia = { id: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string };

async function facebook() {
  const id = process.env.FB_PAGE_ID;
  const token = process.env.FB_PAGE_ACCESS_TOKEN;
  if (!id || !token) return { posts: null, videos: null };

  const auth = `access_token=${encodeURIComponent(token)}`;
  const base = `${FB}/${encodeURIComponent(id)}`;
  const [posts, videos] = await Promise.all([
    getJson<{ data: FbPost[] }>(`${base}/posts?fields=message,story,permalink_url,created_time,full_picture&limit=4&${auth}`),
    getJson<{ data: FbVideo[] }>(`${base}/videos?fields=title,description,permalink_url,created_time,picture&limit=4&${auth}`),
  ]);

  return {
    posts:
      posts?.data.map<LivePost>((p) => ({
        url: p.permalink_url,
        text: p.message || p.story || "",
        date: p.created_time,
        image: p.full_picture,
      })) ?? null,
    videos:
      videos?.data.map<LivePost>((v) => ({
        url: v.permalink_url.startsWith("http") ? v.permalink_url : `https://www.facebook.com${v.permalink_url}`,
        text: v.title || v.description || "",
        date: v.created_time,
        image: v.picture,
      })) ?? null,
  };
}

async function instagram() {
  const token = process.env.IG_ACCESS_TOKEN;
  if (!token) return null;

  const auth = `access_token=${encodeURIComponent(token)}`;
  const [profile, media] = await Promise.all([
    getJson<{ followers_count?: number }>(`${IG}/me?fields=followers_count&${auth}`),
    getJson<{ data: IgMedia[] }>(`${IG}/me/media?fields=id,media_type,media_url,thumbnail_url,permalink&limit=6&${auth}`),
  ]);
  if (!media) return null;

  return {
    followers: profile?.followers_count ?? null,
    media: media.data.flatMap((m) => {
      const image = m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url;
      return image ? [{ url: m.permalink, image }] : [];
    }),
  };
}

export async function GET() {
  const [fb, ig] = await Promise.all([facebook(), instagram()]);
  const feed: SocialFeed = { facebook: fb.posts, videos: fb.videos, instagram: ig };
  return NextResponse.json(feed);
}
