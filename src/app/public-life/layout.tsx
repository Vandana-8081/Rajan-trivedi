import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/public-life");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
