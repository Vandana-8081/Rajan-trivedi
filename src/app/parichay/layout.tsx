import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/parichay");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
