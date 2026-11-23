import { readdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { publishedPosts, updateBlogSitemap, type BlogPostInput } from "../src/content/blog";

const directory = resolve("src/content/posts");
const files = (await readdir(directory)).filter((file) => file.endsWith(".ts"));
const inputs: BlogPostInput[] = await Promise.all(files.map(async (file) => (await import(pathToFileURL(resolve(directory, file)).href)).default));
const target = resolve("public/sitemap.xml");
const existing = await readFile(target, "utf8");
const next = updateBlogSitemap(existing, publishedPosts(inputs));
if (next.trim() !== existing.trim()) await writeFile(target, `${next}\n`);
console.log(`Blog sitemap refreshed: ${publishedPosts(inputs).length} published posts.`);