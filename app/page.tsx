import HomeClient from "@/components/HomeClient";
import { getAllPosts } from "@/lib/posts";

export default function Page() {
  const posts = getAllPosts();
  return <HomeClient posts={posts} />;
}
