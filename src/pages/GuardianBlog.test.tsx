import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { publishedPosts } from "@/content/blog";
import GuardianBlog from "./GuardianBlog";
import GuardianBlogPost, { GuardianArticle } from "./GuardianBlogPost";
import { posts } from "@/content/postRegistry";
import firstPost from "@/content/posts/parental-controls-iphone-without-family-sharing";
import secondPost from "@/content/posts/nfc-app-blocker-parental-controls-iphone";

vi.mock("@/content/postRegistry", () => ({ posts: [] }));

afterEach(() => { cleanup(); posts.splice(0); });

describe("Guardian blog route lifecycle", () => {
  it("makes the published index indexable and cleans the exact article metadata after navigation", () => {
    posts.push(...publishedPosts([firstPost]));
    render(<MemoryRouter initialEntries={["/blog"]}><Routes><Route path="/blog" element={<GuardianBlog />} /><Route path="/blog/:slug" element={<GuardianBlogPost />} /><Route path="/shop" element={<p>Shop destination</p>} /></Routes></MemoryRouter>);
    expect(document.querySelector('meta[name="robots"]')).toBeNull();
    fireEvent.click(screen.getByRole("link", { name: firstPost.title }));
    expect(document.title).toBe("iPhone Parental Controls Without Family Sharing (2 Ways)");
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(firstPost.metaTitle);
    expect(document.querySelector('meta[name="twitter:title"]')?.getAttribute("content")).toBe(firstPost.metaTitle);
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(firstPost.description);
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe("https://www.detachguardian.com/blog/parental-controls-iphone-without-family-sharing");
    const faq = document.getElementById("guardian-blog-faq-schema");
    expect(JSON.parse(faq?.textContent || "{}").mainEntity).toEqual(firstPost.faq?.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })));
    fireEvent.click(screen.getByRole("link", { name: "Order the card" }));
    expect(document.getElementById("guardian-blog-faq-schema")).toBeNull();
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  });
  it("orders both posts newest first, enforces exact heading outline, external link target, and bidirectional related links", () => {
    posts.push(...publishedPosts([firstPost, secondPost]));
    render(<MemoryRouter initialEntries={["/blog"]}><Routes><Route path="/blog" element={<GuardianBlog />} /><Route path="/blog/:slug" element={<GuardianBlogPost />} /></Routes></MemoryRouter>);
    const indexLinks = screen.getAllByRole("heading", { level: 2 }).map((el) => el.textContent);
    expect(indexLinks).toEqual([secondPost.title, firstPost.title]);
    fireEvent.click(screen.getByRole("link", { name: secondPost.title }));
    expect(document.title).toBe("NFC App Blocker for Kids: Brick vs Detach Guardian");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(secondPost.description);
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(secondPost.metaTitle);
    expect(document.querySelector('meta[name="twitter:title"]')?.getAttribute("content")).toBe(secondPost.metaTitle);
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute("content")).toBe(secondPost.description);
    expect(document.querySelector('meta[name="twitter:description"]')?.getAttribute("content")).toBe(secondPost.description);
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe("article");
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute("content")).toBe("https://www.detachguardian.com/blog/nfc-app-blocker-parental-controls-iphone");
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe("https://www.detachguardian.com/blog/nfc-app-blocker-parental-controls-iphone");
    expect(screen.getAllByRole("heading", { level: 1 }).map((el) => el.textContent)).toEqual([secondPost.title]);
    expect(screen.getAllByRole("heading", { level: 2 }).map((el) => el.textContent)).toEqual([
      "Why parents look at NFC app blockers",
      "How Brick works for families",
      "What to look for in a kid-focused setup",
      "How Detach Guardian compares",
      "Which one should you choose?",
      "Frequently asked questions",
    ]);
    expect(screen.getAllByRole("heading", { level: 3 }).map((el) => el.textContent)).toEqual(secondPost.faq?.map(({ question }) => question));
    const whistleOut = screen.getByRole("link", { name: "WhistleOut review" });
    expect(whistleOut.getAttribute("href")).toBe("https://www.whistleout.com/CellPhones/Guides/brick-for-phone-limits-app-review");
    expect(whistleOut.getAttribute("target")).toBe("_blank");
    expect(whistleOut.getAttribute("rel")).toBe("noopener");
    const schemaTypes = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((el) => JSON.parse(el.textContent || "{}")["@type"]);
    expect(schemaTypes).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    const faq = document.getElementById("guardian-blog-faq-schema");
    expect(JSON.parse(faq?.textContent || "{}").mainEntity).toEqual(secondPost.faq?.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })));
    fireEvent.click(screen.getByRole("link", { name: firstPost.title }));
    expect(screen.getByRole("link", { name: secondPost.title })).toBeVisible();
  });
  it("keeps the empty index noindex and does not offer a footer blog link", () => {
    const { unmount } = render(<MemoryRouter><GuardianBlog /></MemoryRouter>);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, follow");
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe("https://www.detachguardian.com/blog");
    expect(screen.queryByRole("link", { name: "Blog" })).not.toBeInTheDocument();
    unmount();
    expect(document.querySelector('meta[name="robots"]')).toBeNull();
    expect(document.getElementById("guardian-blog-breadcrumb-schema")).toBeNull();
  });
  it("renders unknown or unpublished slugs with existing noindex not-found", () => {
    render(<MemoryRouter initialEntries={["/blog/not-published"]}><Routes><Route path="/blog/:slug" element={<GuardianBlogPost />} /></Routes></MemoryRouter>);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, follow");
    expect(document.getElementById("guardian-blog-posting-schema")).toBeNull();
  });
  it("renders real-format Markdown, working section links, visible FAQ and cleans article metadata on navigation", () => {
    const [post] = publishedPosts([{
      slug: "test-only-article", title: "Test-only article", description: "Test description", published: true,
      publishedDate: "2026-11-20", updatedDate: "2026-11-23", author: "Alex", image: "/images/test.webp",
      shortAnswer: "Answer one. Answer two.", body: "## Rules\n\nRead **this**.\n\n### Details\n\n- First\n- Second\n\n| A | B |\n| --- | --- |\n| One | Two |\n\n![Descriptive alt](/images/test.webp)",
      faq: [{ question: "Question?", answer: "Answer stays visible." }],
    }]);
    render(<MemoryRouter initialEntries={["/blog/test-only-article"]}><Routes><Route path="/blog/:slug" element={<GuardianArticle post={post} />} /><Route path="/shop" element={<p>Shop destination</p>} /></Routes></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Rules" }).getAttribute("href")).toBe("#section-rules");
    expect(document.getElementById("section-rules")).not.toBeNull();
    expect(document.getElementById("section-details")).not.toBeNull();
    expect(screen.getByRole("table")).toBeVisible();
    expect(screen.getByRole("img", { name: "Descriptive alt" })).toBeVisible();
    expect(screen.getByText("Answer stays visible.")).toBeVisible();
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe("article");
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe("https://www.detachguardian.com/images/test.webp");
    expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute("content")).toBe("https://www.detachguardian.com/images/test.webp");
    fireEvent.click(screen.getByRole("link", { name: "Order the card" }));
    expect(screen.getByText("Shop destination")).toBeVisible();
    expect(document.getElementById("guardian-blog-posting-schema")).toBeNull();
    expect(document.getElementById("guardian-blog-faq-schema")).toBeNull();
    expect(document.querySelector('meta[property="og:image"]')).toBeNull();
    expect(document.querySelector('meta[name="twitter:image"]')).toBeNull();
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  });
});