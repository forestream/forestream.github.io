import Link from "next/link";
import { formatDate, SECTIONS, type Post } from "@/utils/posts";

export function PostList({
  posts,
  showSection = false,
}: {
  posts: Post[];
  showSection?: boolean;
}) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.path}>
          <Link
            href={post.path}
            className="group -mx-2 flex items-baseline gap-4 rounded px-2 py-1 transition-colors duration-200 hover:bg-slate-100"
          >
            <span>
              {showSection && (
                <span className="mr-2 text-sm text-slate-500">
                  {SECTIONS[post.section].label}
                </span>
              )}
              <span className="group-hover:underline">{post.title}</span>
            </span>
            <time
              dateTime={post.datePublished}
              className="ml-auto shrink-0 text-sm text-slate-500"
            >
              {formatDate(post.datePublished)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
