import BlogList from "@/components/blogs/BlogList";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/blogs");

export default function BlogsPage() {
  return <BlogList />;
}
