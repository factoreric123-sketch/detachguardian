# Guardian posts

Add one `.ts` file per real article, default-exporting a `BlogPostInput` object (type imported from `../blog`). No articles are included yet. Required fields: `slug`, `title`, `description` (maximum 155 characters), `published`, `publishedDate` (ISO date), and `body` (Markdown string).

Optional fields: `updatedDate` (ISO date of a significant content change), `author` (defaults to Detach Guardian Team), `shortAnswer` (2 to 3 sentences), `faq` (plain-text question/answer pairs), `related` (slugs), and `image` (a real site-relative image path, with no default). Supply alt text for every Markdown image. Reading time is calculated at 200 words per minute. Use H2/H3 in article bodies; the page owns the H1.

Only `published: true` articles are discoverable or accessible. Publication automatically enables the footer link. Both build commands regenerate the sitemap from these files; no manual sitemap edits are needed. Publishing the app makes additions live. The current Vite site updates page metadata in the browser; non-JavaScript social crawlers still see the sitewide static fallback.