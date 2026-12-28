export interface NavLink {
  label: string;
  href: string;
}

export interface SocialChannel {
  platform: string;
  handle: string;
  followers: string;
  url: string;
  note?: string;
}

export interface SloganItem {
  text: string;
  sourceLabel: string;
  url: string;
  date: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  href: string;
  iconName: "sprout" | "shield" | "graduation" | "heart" | "road" | "landmark";
}

export interface QuickFact {
  label: string;
  value: string | null;
}

export interface TimelineMilestone {
  date: string;
  title: string;
  description: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

export interface CampaignItem {
  id: string;
  tag: string;
  date: string;
  lead: string;
  title: string;
  summary: string;
  points?: string[];
  objective: string;
  image: string;
  cta?: { label: string; href: string };
  routeStops?: { time: string; place: string }[];
}

export interface FestivalItem {
  festival: string;
  message: string;
  date: string;
}

export interface VisionPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  currentStatus: string;
  commitments: string[];
  partyPromise?: string;
  statsTable?: {
    role: string;
    sanctioned: number;
    posted: number;
  }[];
}

export interface VideoItem {
  date: string;
  title: string;
  duration: string;
  views: string;
  caption: string;
  url: string;
  platform: "Facebook" | "Instagram";
}

export interface PhotoAlbumItem {
  title: string;
  caption: string;
  image: string;
  url?: string;
  category: string;
}

export interface XPostItem {
  date: string;
  topic: string;
  reach: string;
  handle: string;
}

export interface VolunteerRole {
  title: string;
  duty: string;
  time: string;
}

export interface GrievanceCategory {
  id: string;
  name: string;
  subCategories: string[];
  department: string;
}
