import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { APP_STORE_URL } from "@/lib/schema";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { useBlogHead } from "@/components/blog/useBlogHead";
import { formatBlogDate, relatedPosts, remarkBlogHeadings, tableOfContents, type BlogPost } from "@/content/blog";
import { posts } from "@/content/postRegistry";
import NotFound from "./NotFound";

const heading = "text-2xl md:text-3xl font-bold !leading-snug tracking-normal text-center mb-6";
const textLink = "text-foreground underline underline-offset-4";

export function GuardianArticle({ post }: { post: BlogPost }) {
  useBlogHead(post);
  const contents = tableOfContents(post.body);
  const related = relatedPosts(post, posts);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-16 px-6">
        <article className="max-w-[720px] mx-auto min-w-0 break-words">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-8 flex flex-wrap gap-x-2 gap-y-1">
            <Link to="/" className={textLink}>Home</Link><span aria-hidden="true">&gt;</span><Link to="/blog" className={textLink}>Blog</Link><span aria-hidden="true">&gt;</span><span aria-current="page">{post.title}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold !leading-[1.2] tracking-normal text-center mb-6">{post.title}</h1>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-10">
            <span>By {post.author}</span>
            <span>Published <time dateTime={post.publishedDate}>{formatBlogDate(post.publishedDate)}</time></span>
            {post.updatedDate && post.updatedDate !== post.publishedDate && <span>Updated <time dateTime={post.updatedDate}>{formatBlogDate(post.updatedDate)}</time></span>}
            <span>{post.readingTime} min read</span>
          </div>
          {post.shortAnswer && <aside className="border-l-2 border-primary bg-muted p-5 mb-10"><p className="font-semibold mb-2">Short answer</p><p className="text-muted-foreground leading-relaxed">{post.shortAnswer}</p></aside>}
          {contents.length > 0 && <nav aria-label="Table of contents" className="border-y border-border py-6 mb-10"><p className={heading}>Table of contents</p><ul className="space-y-3">{contents.map(({ id, title }) => <li key={id}><a href={`#${id}`} className={textLink}>{title}</a></li>)}</ul></nav>}
          <div className="text-muted-foreground leading-relaxed space-y-5">
            <ReactMarkdown remarkPlugins={[remarkGfm, remarkBlogHeadings]} components={{
              h2: ({ node: _node, ...props }) => <h2 {...props} className={`${heading} text-foreground pt-6 scroll-mt-28`} />,
              h3: ({ node: _node, ...props }) => <h3 {...props} className="text-xl font-semibold text-foreground !leading-snug tracking-normal pt-4 scroll-mt-28" />,
              p: ({ children }) => <p className="leading-relaxed">{children}</p>,
              a: ({ node: _node, href, ...props }) => {
                const external = typeof href === "string" && /^https?:\/\//i.test(href);
                return <a {...props} href={href} className={textLink} {...(external ? { target: "_blank", rel: "noopener" } : {})} />;
              },
              ul: ({ children }) => <ul className="list-disc pl-6 space-y-2">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal pl-6 space-y-2">{children}</ol>,
              img: ({ node: _node, ...props }) => <img {...props} loading="lazy" className="max-w-full h-auto rounded-lg my-6" />,
              table: ({ children }) => <div className="overflow-x-auto max-w-full"><table className="w-full min-w-[640px] border-collapse text-sm">{children}</table></div>,
              th: ({ children }) => <th className="text-left p-3 border-b border-border text-foreground bg-muted">{children}</th>,
              td: ({ children }) => <td className="p-3 border-b border-border align-top">{children}</td>,
              blockquote: ({ children }) => <blockquote className="border-l-2 border-primary pl-4 italic">{children}</blockquote>,
              pre: ({ children }) => <pre className="overflow-x-auto bg-muted p-4 rounded-lg text-sm">{children}</pre>,
              input: ({ node: _node, ...props }) => <input {...props} disabled aria-label="Checklist item" />,
            }}>{post.body}</ReactMarkdown>
          </div>
          {post.faq?.length ? <section className="mt-12"><h2 id="frequently-asked-questions" className={heading}>Frequently asked questions</h2><div className="space-y-6">{post.faq.map(({ question, answer, links }, index) => <div key={question}><h3 id={`faq-question-${index + 1}`} className="text-lg font-semibold !leading-snug tracking-normal mb-2">{question}</h3><p className="text-muted-foreground leading-relaxed">{links?.length ? <ReactMarkdown components={{ p: ({ children }) => <>{children}</>, a: ({ href, children }) => <Link to={href || ""} className={textLink}>{children}</Link> }}>{links.reduce((text, link) => text.replace(link.text, `[${link.text}](${link.href})`), answer)}</ReactMarkdown> : answer}</p></div>)}</div></section> : null}
          {related.length > 0 && <section className="mt-12"><p className={heading}>Related posts</p><div className="grid sm:grid-cols-2 gap-4">{related.map((item) => <BlogPostCard key={item.slug} post={item} headingAs="p" />)}</div></section>}
          <section className="mt-12 border-t border-border pt-10 text-center">
            <p className={heading}>Try Detach Guardian</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild variant="secondary"><a href={APP_STORE_URL}>Download on the App Store</a></Button>
              <Button asChild variant="secondary"><Link to="/shop">Order the card</Link></Button>
            </div>
            <Link to="/parental-controls-iphone" className={`${textLink} inline-block mt-6`}>iPhone Parental Controls Guide</Link>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export default function GuardianBlogPost() {
  const { slug } = useParams();
  const post = posts.find((candidate) => candidate.slug === slug);
  return post ? <GuardianArticle post={post} /> : <NotFound />;
}