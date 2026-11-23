import { publishedPosts, type BlogPostInput } from "./blog";

const modules = import.meta.glob<{ default: BlogPostInput }>("./posts/*.ts", { eager: true });
export const posts = publishedPosts(Object.values(modules).map((module) => module.default));