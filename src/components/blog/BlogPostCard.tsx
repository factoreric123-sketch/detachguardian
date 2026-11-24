import { Link } from "react-router-dom";
import { blogPath, formatBlogDate, type BlogPost } from "@/content/blog";

export default function BlogPostCard({ post, headingAs = "h2" }: { post: BlogPost; headingAs?: "h2" | "p" }) {
  const Title = headingAs;
  return (
    <article className="rounded-lg border border-border bg-card p-6 flex flex-col gap-4 min-w-0">
      <Title className="text-xl font-bold !leading-snug tracking-normal">
        <Link to={blogPath(post)} className="text-foreground underline-offset-4 hover:underline">{post.title}</Link>
      </Title>
      <p className="text-muted-foreground leading-relaxed">{post.description}</p>
      <p className="text-sm text-muted-foreground mt-auto"><time dateTime={post.publishedDate}>{formatBlogDate(post.publishedDate)}</time> · {post.readingTime} min read</p>
    </article>
  );
}