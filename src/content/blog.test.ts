import { describe, expect, it } from "vitest";
import { blogSchemas, blogTitle, publishedPosts, relatedPosts, tableOfContents, updateBlogSitemap, type BlogPostInput } from "./blog";
import bypassPost from "./posts/how-kids-bypass-screen-time-iphone-ios-27";
import firstPost from "./posts/parental-controls-iphone-without-family-sharing";
import secondPost from "./posts/nfc-app-blocker-parental-controls-iphone";
import thirdPost from "./posts/ios-27-screen-time-not-working";

// Test-only content. These fixtures never enter the post registry or live site.
const input: BlogPostInput = { slug: "first-guide", title: "First guide", description: "A concise description", published: true, publishedDate: "2026-11-20", body: "## Rules\n\nRead this guide.\n\n### Details\n\nMore details.\n\n## Rules\n\nA second section." };

describe("Guardian blog publication rules", () => {
  it("publishes the supplied bypass article first with authoritative November 29 timestamps", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost]);
    expect(posts.map(({ slug }) => slug)).toEqual(["how-kids-bypass-screen-time-iphone-ios-27", "ios-27-screen-time-not-working", "nfc-app-blocker-parental-controls-iphone", "parental-controls-iphone-without-family-sharing"]);
    expect(blogSchemas(posts[0])[1].data).toMatchObject({ datePublished: "2026-11-29", dateModified: "2026-11-29" });
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain("<loc>https://www.detachguardian.com/blog/how-kids-bypass-screen-time-iphone-ios-27</loc><lastmod>2026-11-29</lastmod>");
  });
  it("links all four published articles to the other three", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost]);
    for (const post of posts) {
      expect(relatedPosts(post, posts).map(({ slug }) => slug).sort()).toEqual(posts.filter(({ slug }) => slug !== post.slug).map(({ slug }) => slug).sort());
    }
  });
  it("uses metaTitle exactly when supplied and the branded H1 fallback otherwise", () => {
    expect(blogTitle({ ...input, metaTitle: "iPhone Parental Controls Without Family Sharing (2 Ways)" })).toBe("iPhone Parental Controls Without Family Sharing (2 Ways)");
    expect(blogTitle(input)).toBe("First guide | Detach Guardian");
  });
  it("publishes only true posts and sorts newest first", () => {
    const result = publishedPosts([input, { ...input, slug: "draft", published: false }, { ...input, slug: "newest", publishedDate: "2026-11-23" }]);
    expect(result.map((post) => post.slug)).toEqual(["newest", "first-guide"]);
  });
  it("defaults the author and calculates reading time at 200 words per minute", () => {
    const [post] = publishedPosts([{ ...input, body: "word ".repeat(401) }]);
    expect(post.author).toBe("Detach Guardian Team");
    expect(post.readingTime).toBe(3);
  });
  it("rejects descriptions beyond 155 characters", () => {
    expect(() => publishedPosts([{ ...input, description: "x".repeat(156) }])).toThrow();
    expect(publishedPosts([{ ...input, description: "x".repeat(155) }])).toHaveLength(1);
  });
  it("creates H2-only contents with unique stable IDs including H3 collisions", () => {
    expect(tableOfContents(input.body).map(({ title, id }) => ({ title, id }))).toEqual([{ title: "Rules", id: "section-rules" }, { title: "Rules", id: "section-rules-2" }]);
  });
  it("limits related cards to three published other articles", () => {
    const candidates = publishedPosts([input, ...["a", "b", "c", "d"].map((slug) => ({ ...input, slug })), { ...input, slug: "draft", published: false }]);
    expect(relatedPosts({ ...input, related: ["first-guide", "a", "b", "c", "d", "draft"] }, candidates).map((post) => post.slug)).toEqual(["a", "b", "c"]);
  });
  it("only emits breadcrumb schema on index and BlogPosting plus matching visible FAQ on articles", () => {
    const [post] = publishedPosts([{ ...input, faq: [{ question: "Question?", answer: "Exact answer." }] }]);
    expect(blogSchemas().map(({ data }) => data["@type"])).toEqual(["BreadcrumbList"]);
    const schemas = blogSchemas(post);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[2].data.mainEntity).toEqual([{ "@type": "Question", name: "Question?", acceptedAnswer: { "@type": "Answer", text: "Exact answer." } }]);
    expect(schemas[1].data.mainEntityOfPage).toBe("https://www.detachguardian.com/blog/first-guide");
    expect(schemas[1].data).not.toHaveProperty("image");
  });
  it("uses the supplied image only and reflects configurable author", () => {
    const [post] = publishedPosts([{ ...input, image: "/images/real-photo.webp", author: "Alex" }]);
    expect(blogSchemas(post)[1].data.image).toBe("https://www.detachguardian.com/images/real-photo.webp");
    expect(blogSchemas(post)[1].data.author).toEqual({ "@type": "Person", name: "Alex" });
  });
  it("omits empty blog URLs and uses page-specific dates without changing existing lastmod", () => {
    const existing = '<urlset>\n  <url><loc>https://www.detachguardian.com/</loc><lastmod>2026-10-01</lastmod></url>\n  <url><loc>https://www.detachguardian.com/blog/old</loc><lastmod>2026-11-01</lastmod></url>\n</urlset>';
    const empty = updateBlogSitemap(existing, []);
    expect(empty).not.toContain("/blog");
    expect(empty).toContain("<lastmod>2026-10-01</lastmod>");
    const result = updateBlogSitemap(empty, publishedPosts([{ ...input, updatedDate: "2026-11-23" }]));
    expect(result).toContain("<loc>https://www.detachguardian.com/blog</loc><lastmod>2026-11-23</lastmod></url>");
    expect(result).toContain("<loc>https://www.detachguardian.com/blog/first-guide</loc><lastmod>2026-11-23</lastmod>");
    expect(updateBlogSitemap(result, publishedPosts([input]))).not.toContain("2026-11-23");
  });
});