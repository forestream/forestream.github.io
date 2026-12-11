import { LogsProvider } from "./logs-provider";
import { getAllPosts } from "@/utils/posts";

export async function HeaderDataLayer({
  children,
}: {
  children: React.ReactNode;
}) {
  const posts = await getAllPosts();
  return (
    <LogsProvider logs={{ postPaths: posts.map((post) => post.path) }}>
      {children}
    </LogsProvider>
  );
}
