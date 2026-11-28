import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { toString } from "mdast-util-to-string";
import type { Root, Heading } from "mdast";

export const BLOG_SITE = "https://www.detachguardian.com";
export interface BlogPostInput {
  slug: string;
  title: string;
  metaTitle?: string;
  description: string;
  published: boolean;
  publishedDate: string;
  updatedDate?: string;
  author?: string;
  body: string;
  shortAnswer?: string;
  faq?: { question: string; answer: string; links?: { text: string; href: string }[] }[];
  related?: string[];
  image?: string;
}
export type BlogPost = BlogPostInput & { author: string; readingTime: number };

export function headingEntries(tree: Root) {
  const counts = new Map<string, number>();
  const entries: { node: Heading; title: string; id: string; depth: number }[] = [];
  const walk = (node: Root | Root["children"][number]) => {
    if (node.type === "heading" && (node.depth === 2 || node.depth === 3)) {
      const title = toString(node);
      const base = `section-${title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "heading"}`;
      const count = (counts.get(base) || 0) + 1;
      counts.set(base, count);
      entries.push({ node, title, id: count === 1 ? base : `${base}-${count}`, depth: node.depth });
    }
    if ("children" in node) node.children.forEach((child) => walk(child as Root["children"][number]));
  };
  walk(tree);
  return entries;
}
export function remarkBlogHeadings() {
  return (tree: Root) => {
    headingEntries(tree).forEach(({ node, id }) => {
      node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
    });
  };
}
export const parseBody = (body: string) => unified().use(remarkParse).use(remarkGfm).parse(body);
export const tableOfContents = (body: string) => headingEntries(parseBody(body)).filter(({ depth }) => depth === 2);

const isDate = (value: string) => /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value) && Number.isFinite(Date.parse(value));
export function publishedPosts(inputs: BlogPostInput[]): BlogPost[] {
  const slugs = new Set<string>();
  return inputs.filter((post) => post.published === true).map((post) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || slugs.has(post.slug)) throw new Error(`Invalid or duplicate blog slug: ${post.slug}`);
    slugs.add(post.slug);
    if (!post.title.trim() || !post.description.trim() || post.description.length > 155) throw new Error(`Invalid blog title or description: ${post.slug}`);
    if (!isDate(post.publishedDate) || (post.updatedDate && (!isDate(post.updatedDate) || Date.parse(post.updatedDate) < Date.parse(post.publishedDate)))) throw new Error(`Invalid blog date: ${post.slug}`);
    const tree = parseBody(post.body);
    if (tree.children.some((node) => node.type === "heading" && node.depth === 1)) throw new Error(`Use H2/H3, not H1, in blog body: ${post.slug}`);
    if (post.image && (!post.image.startsWith("/") || post.image.startsWith("//") || /[?#]/.test(post.image))) throw new Error(`Blog image must use a site-relative path: ${post.slug}`);
    const words = toString(tree).trim().split(/\s+/).filter(Boolean).length;
    return { ...post, author: post.author?.trim() || "Detach Guardian Team", readingTime: Math.max(1, Math.ceil(words / 200)) };
  }).sort((a, b) => Date.parse(b.publishedDate) - Date.parse(a.publishedDate));
}
export const blogPath = (post: BlogPostInput) => `/blog/${post.slug}`;
export const blogTitle = (post: BlogPostInput) => post.metaTitle ?? `${post.title} | Detach Guardian`;
export const blogImage = (post: BlogPostInput) => post.image ? `${BLOG_SITE}${post.image}` : undefined;
export const relatedPosts = (post: BlogPostInput, posts: BlogPost[]) => posts.filter((candidate) => candidate.slug !== post.slug && post.related?.includes(candidate.slug)).slice(0, 3);
export const formatBlogDate = (value: string) => new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(value));

export function blogSchemas(post?: BlogPost) {
  const path = post ? blogPath(post) : "/blog";
  const crumbs = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, ...(post ? [{ name: post.title, path }] : [])];
  const schemas: { id: string; data: Record<string, unknown> }[] = [{
    id: "guardian-blog-breadcrumb-schema",
    data: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: `${BLOG_SITE}${crumb.path}` })) },
  }];
  if (post) {
    schemas.push({ id: "guardian-blog-posting-schema", data: {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description,
      datePublished: post.publishedDate, dateModified: post.updatedDate || post.publishedDate,
      author: { "@type": post.author === "Detach Guardian Team" ? "Organization" : "Person", name: post.author },
      publisher: { "@type": "Organization", name: "Detach Guardian", url: `${BLOG_SITE}/` },
      mainEntityOfPage: `${BLOG_SITE}${path}`, ...(post.image ? { image: blogImage(post) } : {}),
    } });
    if (post.faq?.length) schemas.push({ id: "guardian-blog-faq-schema", data: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: post.faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) } });
  }
  return schemas;
}
const xml = (value: string) => value.replace(/[<>&"']/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[char] || char));
export function updateBlogSitemap(existing: string, posts: BlogPost[]) {
  const base = existing.replace(/\s*<url>\s*<loc>https:\/\/www\.detachguardian\.com\/blog(?:\/[^<]*)?<\/loc>[\s\S]*?<\/url>/g, "");
  const latest = posts.map((post) => post.updatedDate || post.publishedDate).sort().at(-1);
  const entries = posts.length ? [`  <url><loc>${BLOG_SITE}/blog</loc><lastmod>${xml(latest || posts[0].publishedDate)}</lastmod></url>`, ...posts.map((post) => `  <url><loc>${BLOG_SITE}${blogPath(post)}</loc><lastmod>${xml(post.updatedDate || post.publishedDate)}</lastmod></url>`)] : [];
  return base.replace(/\s*<\/urlset>/, `\n${entries.length ? `${entries.join("\n")}\n` : ""}</urlset>`);
}