import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Organic Roots Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-[var(--color-background)] pt-36 pb-6">
        <div className="container-site">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            <Link href="/blog" className="hover:text-[var(--color-primary)] transition-colors">Blog</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            <span className="text-[var(--color-text)] truncate max-w-[200px]">{post.title}</span>
          </nav>
        </div>
      </section>

      <article className="bg-white pb-20">
        <div className="container-site">
          <div className="max-w-[700px] mx-auto">
            <div className="mb-4">
              <span className="inline-block px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide bg-[var(--color-accent)] text-[var(--color-primary)] rounded-full">
                {post.category}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-[48px] font-medium text-[var(--color-primary)] leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-[var(--color-text-muted)] mb-8 pb-8 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <Image src={post.authorAvatar} alt={post.author} width={40} height={40} className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-[var(--color-text)]">{post.author}</span>
                  <span className="block text-xs text-[var(--color-text-muted)]">{post.date} · {post.readTime}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden mb-12 max-w-[1000px] mx-auto">
            <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(max-width: 1000px) 100vw, 1000px" priority />
          </div>

          <div className="max-w-[700px] mx-auto">
            <div className="text-base text-[var(--color-text-light)] leading-relaxed space-y-6">
              {post.content.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-[var(--color-border)]">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1.5 text-xs bg-[var(--color-background)] text-[var(--color-text-muted)] rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[var(--color-border)]">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
