import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { useBlogHead } from "@/components/blog/useBlogHead";
import { posts } from "@/content/postRegistry";

export default function GuardianBlog() {
  useBlogHead(undefined, posts.length === 0);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-16 px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl text-center font-bold !leading-tight tracking-normal mb-6">Detach Guardian Blog</h1>
        <p className="text-center text-muted-foreground leading-relaxed mb-12">Guides on iPhone parental controls, screen time rules and school phone policies.</p>
        {posts.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{posts.map((post) => <BlogPostCard key={post.slug} post={post} />)}</div> : <p className="text-center text-muted-foreground py-10">New guides are coming soon.</p>}
      </main>
      <Footer />
    </div>
  );
}