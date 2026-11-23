import { useEffect } from "react";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import { blogImage, blogPath, blogSchemas, type BlogPost } from "@/content/blog";

export function useBlogHead(post?: BlogPost, empty = false) {
  useEffect(() => {
    const path = post ? blogPath(post) : "/blog";
    setCanonical(path);
    setSocialMeta({
      title: post ? `${post.title} | Detach Guardian` : "Detach Guardian Blog | iPhone Parental Controls Guides",
      description: post?.description || "Guides on iPhone parental controls, screen time rules and school phone policies from Detach Guardian.",
      path, type: post ? "article" : "website",
    });
    const scripts = blogSchemas(post).map(({ id, data }) => {
      const script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
      return script;
    });
    const restores: (() => void)[] = [];
    const meta = (attribute: "name" | "property", key: string, value?: string) => {
      const original = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      const previous = original?.getAttribute("content");
      let element = original;
      if (value) {
        if (!element) {
          element = document.createElement("meta");
          element.setAttribute(attribute, key);
          document.head.appendChild(element);
        }
        element.content = value;
      } else element?.remove();
      restores.push(() => {
        if (original) {
          if (previous !== null && previous !== undefined) original.content = previous;
          if (!original.isConnected) document.head.appendChild(original);
        } else element?.remove();
      });
    };
    // No inherited share image when this article does not supply one.
    meta("property", "og:image", post ? blogImage(post) : undefined);
    meta("name", "twitter:image", post ? blogImage(post) : undefined);
    if (empty) meta("name", "robots", "noindex, follow");
    return () => {
      scripts.forEach((script) => script.remove());
      restores.forEach((restore) => restore());
      resetCanonical();
      resetSocialMeta();
    };
  }, [post, empty]);
}