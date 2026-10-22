import type { FeaturedPost } from "@/lib/home/featured-content";
import { PostCard } from "@/components/home/post-card";
import { SectionHeading } from "@/components/home/section-heading";

export function FeaturedGuides({ posts }: { posts: FeaturedPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="mb-20">
      <SectionHeading
        eyebrow="Start here"
        title="Guides worth reading before your first hand"
        description="These break down how each game actually works — the rules, the hands that win, and the moves that cost you money."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* No `priority` here — this section renders below the full-viewport
           Hero (components/home/hero.tsx), so its first card is never the
           actual LCP candidate. Marking it eager/high-priority anyway just
           stole fetch priority from the real hero image. */}
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
