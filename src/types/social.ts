export type LivePost = {
  url: string;
  text: string;
  date: string;
  image?: string;
};

export type SocialFeed = {
  facebook: LivePost[] | null;
  videos: LivePost[] | null;
  instagram: { followers: number | null; media: { url: string; image: string }[] } | null;
};
