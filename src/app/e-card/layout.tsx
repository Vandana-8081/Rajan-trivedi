import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/e-card");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
