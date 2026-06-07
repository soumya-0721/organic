import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog | Organic Roots",
  description: "Explore stories from our family farms, nutritional insights, organic living tips, and the people behind your food. Join the Organic Roots community.",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-[var(--color-background)] pt-40 pb-20">
        <div className="container-site">
          <div className="max-w-[700px]">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              Journal
            </span>
            <h1 className="font-serif text-4xl md:text-[56px] font-medium leading-tight text-[var(--color-primary)] mb-4">
              Blog
            </h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed max-w-[560px]">
              Stories from our family farms, nutritional insights, organic living tips, and the people behind your food. Join the Organic Roots community.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group bg-[var(--color-background)] rounded-xl overflow-hidden transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_12px_48px_rgba(27,58,45,0.14)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-600 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide bg-[var(--color-accent)] text-[var(--color-primary)] rounded-full z-10">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)] mb-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[var(--color-primary)] mb-2 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <Image src={post.authorAvatar} alt={post.author} width={32} height={32} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs font-medium text-[var(--color-text)]">{post.author}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
