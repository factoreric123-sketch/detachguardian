import { describe, expect, it } from "vitest";
import { blogSchemas, blogTitle, publishedPosts, relatedPosts, tableOfContents, updateBlogSitemap, type BlogPostInput } from "./blog";
import bypassPost from "./posts/how-kids-bypass-screen-time-iphone-ios-27";
import chatgptPost from "./posts/block-chatgpt-ai-chatbots-child-iphone";
import reinstallPost from "./posts/kids-delete-reinstall-apps-reset-screen-time-iphone";
import shortsPost from "./posts/block-youtube-shorts-child-iphone";
import forgotPost from "./posts/forgot-screen-time-passcode-child-iphone";
import robloxPost from "./posts/roblox-screen-time-not-working-iphone";
import firstIphonePost from "./posts/first-iphone-for-kids-parental-controls-setup-ios-27";
import bedtimePost from "./posts/stop-child-using-iphone-after-bedtime";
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
  it("publishes the bedtime article first with December 2 dates, exact headings and FAQ schema", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost]);
    expect(posts[0].slug).toBe("stop-child-using-iphone-after-bedtime");
    expect(blogTitle(posts[0])).toBe("Stop Kids Using iPhone After Bedtime: Parent Guide");
    const schemas = blogSchemas(posts[0]);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[1].data).toMatchObject({ datePublished: "2026-12-02", dateModified: "2026-12-02" });
    expect((schemas[2].data.mainEntity as { acceptedAnswer: { text: string } }[]).map((item) => item.acceptedAnswer.text)).toEqual(bedtimePost.faq?.map(({ answer }) => answer));
    expect(bedtimePost.faq).toHaveLength(8);
    expect(tableOfContents(posts[0].body).map(({ title }) => title)).toEqual(["Why kids use their iPhone after bedtime", "Start with the conversation, not the lock", "How to set a bedtime lock on iPhone", "Why bedtime locks fail", "When a stronger bedtime lock helps"]);
    expect(JSON.stringify(bedtimePost)).not.toContain("\u2014");
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain("<loc>https://www.detachguardian.com/blog/stop-child-using-iphone-after-bedtime</loc><lastmod>2026-12-02</lastmod>");
  });
  it("shows the bedtime article on the two requested posts and links it to its three related posts", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost]);
    const related = (slug: string) => relatedPosts(posts.find((post) => post.slug === slug)!, posts).map((post) => post.slug);
    expect(related("ios-27-screen-time-not-working")).toContain("stop-child-using-iphone-after-bedtime");
    expect(related("how-kids-bypass-screen-time-iphone-ios-27")).toContain("stop-child-using-iphone-after-bedtime");
    expect(related("parental-controls-iphone-without-family-sharing")).not.toContain("stop-child-using-iphone-after-bedtime");
    expect(related("nfc-app-blocker-parental-controls-iphone")).not.toContain("stop-child-using-iphone-after-bedtime");
    expect(related("stop-child-using-iphone-after-bedtime").sort()).toEqual(["how-kids-bypass-screen-time-iphone-ios-27", "ios-27-screen-time-not-working", "parental-controls-iphone-without-family-sharing"]);
  });
  it("publishes the delete and reinstall article first with December 17 dates, exact headings, FAQ schema and requested related links", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost, firstIphonePost, robloxPost, forgotPost, shortsPost, reinstallPost]);
    const slug = "kids-delete-reinstall-apps-reset-screen-time-iphone";
    expect(posts[0].slug).toBe(slug);
    expect(blogTitle(posts[0])).toBe("Kids Deleting Apps to Reset Screen Time? How to Stop It");
    expect(blogTitle(posts[0]).length).toBeLessThanOrEqual(55);
    const schemas = blogSchemas(posts[0]);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[1].data).toMatchObject({ datePublished: "2026-12-17", dateModified: "2026-12-17" });
    expect((schemas[2].data.mainEntity as { acceptedAnswer: { text: string } }[]).map((item) => item.acceptedAnswer.text)).toEqual(reinstallPost.faq?.map(({ answer }) => answer));
    expect(reinstallPost.faq).toHaveLength(8);
    expect(tableOfContents(posts[0].body).map(({ title }) => title)).toEqual(["Why deleting an app can reset the limit", "Block deleting and installing apps", "The Home Screen gap", "When settings do not hold"]);
    expect(posts[0].body).not.toMatch(/^(### |[-*] )/m);
    expect(JSON.stringify(reinstallPost)).not.toContain("\u2014");
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain(`<loc>https://www.detachguardian.com/blog/${slug}</loc><lastmod>2026-12-17</lastmod>`);
    const related = (from: string) => relatedPosts(posts.find((post) => post.slug === from)!, posts).map((post) => post.slug);
    for (const from of ["how-kids-bypass-screen-time-iphone-ios-27", "ios-27-screen-time-not-working", "forgot-screen-time-passcode-child-iphone"]) expect(related(from)).toContain(slug);
    expect(related(slug).sort()).toEqual(["block-youtube-shorts-child-iphone", "forgot-screen-time-passcode-child-iphone", "how-kids-bypass-screen-time-iphone-ios-27"]);
    for (const [, target] of reinstallPost.body.matchAll(/\]\(\/blog\/([^)]+)\)/g)) expect(posts.map((post) => post.slug)).toContain(target);
  });
  it("publishes the YouTube Shorts article first with December 13 dates, exact headings, FAQ schema and requested related links", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost, firstIphonePost, robloxPost, forgotPost, shortsPost]);
    const slug = "block-youtube-shorts-child-iphone";
    expect(posts[0].slug).toBe(slug);
    expect(blogTitle(posts[0])).toBe("How to Block YouTube Shorts on a Child's iPhone");
    expect(blogTitle(posts[0]).length).toBeLessThanOrEqual(55);
    const schemas = blogSchemas(posts[0]);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[1].data).toMatchObject({ datePublished: "2026-12-13", dateModified: "2026-12-13" });
    expect((schemas[2].data.mainEntity as { acceptedAnswer: { text: string } }[]).map((item) => item.acceptedAnswer.text)).toEqual(shortsPost.faq?.map(({ answer }) => answer));
    expect(shortsPost.faq).toHaveLength(8);
    expect(tableOfContents(posts[0].body).map(({ title }) => title)).toEqual(["Option 1: Set a Shorts limit in the YouTube app", "Option 2: Use a supervised account with Family Link", "Close the browser loophole", "When you need all of YouTube off"]);
    expect(posts[0].body).not.toMatch(/^(### |[-*] )/m);
    expect(JSON.stringify(shortsPost)).not.toContain("\u2014");
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain(`<loc>https://www.detachguardian.com/blog/${slug}</loc><lastmod>2026-12-13</lastmod>`);
    const related = (from: string) => relatedPosts(posts.find((post) => post.slug === from)!, posts).map((post) => post.slug);
    for (const from of ["stop-child-using-iphone-after-bedtime", "roblox-screen-time-not-working-iphone", "first-iphone-for-kids-parental-controls-setup-ios-27"]) expect(related(from)).toContain(slug);
    expect(related(slug).sort()).toEqual(["ios-27-screen-time-not-working", "roblox-screen-time-not-working-iphone", "stop-child-using-iphone-after-bedtime"]);
    for (const [, target] of shortsPost.body.matchAll(/\]\(\/blog\/([^)]+)\)/g)) expect(posts.map((post) => post.slug)).toContain(target);
  });
  it("publishes the forgotten passcode article first with December 11 dates, exact headings, FAQ schema and requested related links", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost, firstIphonePost, robloxPost, forgotPost]);
    const slug = "forgot-screen-time-passcode-child-iphone";
    expect(posts[0].slug).toBe(slug);
    expect(blogTitle(posts[0])).toBe("Forgot Child's Screen Time Passcode? iOS 27 Reset Guide");
    expect(blogTitle(posts[0]).length).toBeLessThanOrEqual(55);
    const schemas = blogSchemas(posts[0]);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[1].data).toMatchObject({ datePublished: "2026-12-11", dateModified: "2026-12-11" });
    expect((schemas[2].data.mainEntity as { acceptedAnswer: { text: string } }[]).map((item) => item.acceptedAnswer.text)).toEqual(forgotPost.faq?.map(({ answer }) => answer));
    expect(forgotPost.faq).toHaveLength(8);
    expect(tableOfContents(posts[0].body).map(({ title }) => title)).toEqual(["Reset the passcode on iOS 27", "If \"Forgot Passcode\" is missing", "If your child learned the passcode", "When a passcode is not enough"]);
    expect(posts[0].body).not.toMatch(/^(### |[-*] )/m);
    expect(JSON.stringify(forgotPost)).not.toContain("\u2014");
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain(`<loc>https://www.detachguardian.com/blog/${slug}</loc><lastmod>2026-12-11</lastmod>`);
    const related = (from: string) => relatedPosts(posts.find((post) => post.slug === from)!, posts).map((post) => post.slug);
    for (const from of ["ios-27-screen-time-not-working", "how-kids-bypass-screen-time-iphone-ios-27", "roblox-screen-time-not-working-iphone"]) expect(related(from)).toContain(slug);
    expect(related(slug).sort()).toEqual(["how-kids-bypass-screen-time-iphone-ios-27", "ios-27-screen-time-not-working", "roblox-screen-time-not-working-iphone"]);
    for (const [, target] of forgotPost.body.matchAll(/\]\(\/blog\/([^)]+)\)/g)) expect(posts.map((post) => post.slug)).toContain(target);
  });
  it("publishes the Roblox article first with December 8 dates, exact headings, FAQ schema and requested related links", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost, firstIphonePost, robloxPost]);
    const slug = "roblox-screen-time-not-working-iphone";
    expect(posts[0].slug).toBe(slug);
    expect(blogTitle(posts[0])).toBe("Roblox Screen Time Not Working on iPhone? Fixes");
    expect(blogTitle(posts[0]).length).toBeLessThanOrEqual(49);
    const schemas = blogSchemas(posts[0]);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[1].data).toMatchObject({ datePublished: "2026-12-08", dateModified: "2026-12-08" });
    expect((schemas[2].data.mainEntity as { acceptedAnswer: { text: string } }[]).map((item) => item.acceptedAnswer.text)).toEqual(robloxPost.faq?.map(({ answer }) => answer));
    expect(robloxPost.faq).toHaveLength(8);
    expect(tableOfContents(posts[0].body).map(({ title }) => title)).toEqual(["Why Roblox seems to ignore Screen Time on iPhone", "Check the usual causes first", "Set a Roblox limit in iOS 27", "Use Roblox's own parental controls too", "When settings are not enough"]);
    expect(posts[0].body).not.toMatch(/^(### |[-*] )/m);
    expect(JSON.stringify(robloxPost)).not.toContain("\u2014");
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain(`<loc>https://www.detachguardian.com/blog/${slug}</loc><lastmod>2026-12-08</lastmod>`);
    const related = (from: string) => relatedPosts(posts.find((post) => post.slug === from)!, posts).map((post) => post.slug);
    for (const from of ["ios-27-screen-time-not-working", "how-kids-bypass-screen-time-iphone-ios-27", "first-iphone-for-kids-parental-controls-setup-ios-27"]) expect(related(from)).toContain(slug);
    expect(related(slug).sort()).toEqual(["first-iphone-for-kids-parental-controls-setup-ios-27", "how-kids-bypass-screen-time-iphone-ios-27", "ios-27-screen-time-not-working"]);
    for (const [, target] of robloxPost.body.matchAll(/\]\(\/blog\/([^)]+)\)/g)) expect(posts.map((post) => post.slug)).toContain(target);
  });
  it("publishes the first iPhone article first with December 4 dates, exact headings and FAQ schema", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost, firstIphonePost]);
    expect(posts[0].slug).toBe("first-iphone-for-kids-parental-controls-setup-ios-27");
    expect(blogTitle(posts[0])).toBe("First iPhone for Kids: iOS 27 Parental Controls Setup");
    const schemas = blogSchemas(posts[0]);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[1].data).toMatchObject({ datePublished: "2026-12-04", dateModified: "2026-12-04" });
    expect((schemas[2].data.mainEntity as { acceptedAnswer: { text: string } }[]).map((item) => item.acceptedAnswer.text)).toEqual(firstIphonePost.faq?.map(({ answer }) => answer));
    expect(firstIphonePost.faq).toHaveLength(8);
    expect(tableOfContents(posts[0].body).map(({ title }) => title)).toEqual(["Before you hand over the first iPhone", "iOS 27 parental controls setup checklist", "No Family Sharing? Set it up on the child's iPhone", "What Screen Time will not enforce", "When you want a stronger lock"]);
    expect(posts[0].body).not.toMatch(/^### /m);
    expect(JSON.stringify(firstIphonePost)).not.toContain("\u2014");
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain("<loc>https://www.detachguardian.com/blog/first-iphone-for-kids-parental-controls-setup-ios-27</loc><lastmod>2026-12-04</lastmod>");
  });
  it("shows the first iPhone article on the three requested posts only, and every internal blog link in it resolves", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost, firstIphonePost]);
    const slug = "first-iphone-for-kids-parental-controls-setup-ios-27";
    const related = (from: string) => relatedPosts(posts.find((post) => post.slug === from)!, posts).map((post) => post.slug);
    for (const from of ["parental-controls-iphone-without-family-sharing", "ios-27-screen-time-not-working", "how-kids-bypass-screen-time-iphone-ios-27"]) expect(related(from)).toContain(slug);
    expect(related("nfc-app-blocker-parental-controls-iphone")).not.toContain(slug);
    expect(related("stop-child-using-iphone-after-bedtime")).not.toContain(slug);
    expect(related(slug).sort()).toEqual(["how-kids-bypass-screen-time-iphone-ios-27", "ios-27-screen-time-not-working", "stop-child-using-iphone-after-bedtime"]);
    const linked = [...firstIphonePost.body.matchAll(/\]\(\/blog\/([^)]+)\)/g)].map((match) => match[1]);
    expect(linked).toHaveLength(3);
    for (const target of linked) expect(posts.map((post) => post.slug)).toContain(target);
  });
  it("publishes the ChatGPT article first with December 18 dates, exact headings, FAQ schema and requested related links", () => {
    const posts = publishedPosts([firstPost, secondPost, thirdPost, bypassPost, bedtimePost, firstIphonePost, robloxPost, forgotPost, shortsPost, reinstallPost, chatgptPost]);
    const slug = "block-chatgpt-ai-chatbots-child-iphone";
    expect(posts[0].slug).toBe(slug);
    expect(blogTitle(posts[0])).toBe("Block ChatGPT & AI Chatbots on Your Child's iPhone");
    const schemas = blogSchemas(posts[0]);
    expect(schemas.map(({ data }) => data["@type"])).toEqual(["BreadcrumbList", "BlogPosting", "FAQPage"]);
    expect(schemas[1].data).toMatchObject({ datePublished: "2026-12-18", dateModified: "2026-12-18" });
    expect((schemas[2].data.mainEntity as { acceptedAnswer: { text: string } }[]).map((item) => item.acceptedAnswer.text)).toEqual(chatgptPost.faq?.map(({ answer }) => answer));
    expect(chatgptPost.faq).toHaveLength(8);
    expect(tableOfContents(posts[0].body).map(({ title }) => title)).toEqual(["What ChatGPT's parental controls do and do not cover", "Block the ChatGPT app and website on your child's iPhone", "Cover other AI chatbots and wrapper apps", "Check Apple's own ChatGPT switch", "When settings do not hold"]);
    expect(posts[0].body).not.toMatch(/^(### |[-*] )/m);
    expect(JSON.stringify(chatgptPost)).not.toContain("\u2014");
    expect(updateBlogSitemap("<urlset></urlset>", posts)).toContain(`<loc>https://www.detachguardian.com/blog/${slug}</loc><lastmod>2026-12-18</lastmod>`);
    const related = (from: string) => relatedPosts(posts.find((post) => post.slug === from)!, posts).map((post) => post.slug);
    for (const from of ["parental-controls-iphone-without-family-sharing", "stop-child-using-iphone-after-bedtime", "block-youtube-shorts-child-iphone"]) expect(related(from)).toContain(slug);
    expect(related(slug)).toEqual(["block-youtube-shorts-child-iphone", "stop-child-using-iphone-after-bedtime", "ios-27-screen-time-not-working"]);
    const linked = [...chatgptPost.body.matchAll(/\]\(\/blog\/([^)]+)\)/g)].map((match) => match[1]);
    expect(linked).toHaveLength(3);
    for (const target of linked) expect(posts.map((post) => post.slug)).toContain(target);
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