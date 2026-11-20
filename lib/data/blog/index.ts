import type { BlogPost } from "@/types";
import { guidePosts } from "@/lib/data/blog/guides";
import { knowledgePosts } from "@/lib/data/blog/knowledge";

function byNewestFirst(a: BlogPost, b: BlogPost): number {
  return b.publishedAt.localeCompare(a.publishedAt);
}

export const blogPosts: BlogPost[] = [...guidePosts, ...knowledgePosts].sort(byNewestFirst);

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
