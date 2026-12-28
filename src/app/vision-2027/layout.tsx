import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/vision-2027");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
