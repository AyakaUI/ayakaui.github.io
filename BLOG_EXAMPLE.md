# Example blog post

The bundled example post is available at:

`/blog/2026-11-20-a-new-chapter-for-ayakaui/`

Its source markdown is `content/blog/2026-11-20-a-new-chapter-for-ayakaui.md`.

Assets copied from `AyakaUI-CI/blog_assets`:
- `2026-11-20/banner.webp` -> `public/blog/2026-11-20/banner.webp` (article cover)
- `banner.webp` -> `public/blog/banner.webp` (inline article image)

The sample post is bundled in `lib/blog-sample.ts` and merged into the blog list. This ensures `generateStaticParams()` always receives a real slug for Next.js static export, even if the remote GitHub API is unavailable during build.

To add more static-export articles, make sure their slugs are returned by `getBlogPosts()` at build time.
