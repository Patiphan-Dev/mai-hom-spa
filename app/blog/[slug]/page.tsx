import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/lib/data/blog";
import { MediaImage } from "@/components/ui/MediaImage";
import { Button } from "@/components/ui/Button";
import { formatThaiDate } from "@/lib/utils";

interface BlogDetailParams {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailParams): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogDetailPage({ params }: BlogDetailParams) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-xs text-charcoal/50">
        {formatThaiDate(post.publishedAt)} · อ่าน {post.readMinutes} นาที
      </p>
      <h1 className="font-heading mt-2 text-3xl text-charcoal sm:text-4xl">{post.title}</h1>

      <MediaImage
        id={post.coverImage}
        alt={post.title}
        className="mt-6 h-64 w-full"
        sizes="(min-width: 672px) 672px, 100vw"
        preload
      />

      <div className="mt-8 flex flex-col gap-8 text-charcoal/80">
        {post.content.map((section, index) => (
          <section key={section.heading ?? index} className="flex flex-col gap-4">
            {section.heading ? <h2 className="font-heading text-2xl text-charcoal">{section.heading}</h2> : null}
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-moss/10 px-3 py-1 text-xs text-moss-dark">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/booking">จองคิว</Button>
        <Button href="/blog" variant="outline">
          บทความทั้งหมด
        </Button>
      </div>
    </article>
  );
}
