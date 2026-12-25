import Link from "next/link";
import styles from "./Blog.module.css";

function formatDate(dateStr: string | null) {
  if (!dateStr) return null;
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogList({ posts }: { posts: any[] }) {
  const [featured, ...rest] = posts;

  return (
    <section className={styles.blog}>
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.orbOne} />
        <span className={styles.orbTwo} />
      </div>

      <div className={styles.inner}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot} />
          THE AYAKAUI JOURNAL
        </div>

        <header className={styles.hero}>
          <h1 className={styles.title}>
            Stories behind
            <br />
            <span>the experience.</span>
          </h1>
          <p className={styles.subtitle}>
            The latest news, release notes, ideas and behind-the-scenes updates
            from the AyakaUI project.
          </p>
          <div className={styles.heroMeta}>
            <span>{posts.length} {posts.length === 1 ? "ARTICLE" : "ARTICLES"}</span>
            <span className={styles.metaDivider} />
            <span>NEWS &amp; DEVELOPMENT</span>
          </div>
        </header>

        {posts.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>✳</span>
            <h2>Something is taking shape.</h2>
            <p>There are no articles here just yet. Check back soon for updates.</p>
          </div>
        ) : (
          <>
            {featured && (
              <div className={styles.featuredWrap}>
                <div className={styles.sectionHeading}>
                  <span>01 / FEATURED STORY</span>
                  <span className={styles.headingLine} />
                </div>
                <Link href={`/blog/${featured.slug}`} className={styles.featured}>
                  <div className={styles.featuredArtwork}>
                    {featured.banner ? (
                      <img src={featured.banner} alt="" />
                    ) : (
                      <>
                        <div className={styles.artworkRing} />
                        <div className={styles.artworkCore}>A</div>
                        <span className={styles.artworkCaption}>AYAKAUI<br />DEVELOPMENT LOG</span>
                        <span className={styles.artworkSpark}>✳</span>
                      </>
                    )}
                  </div>
                  <div className={styles.featuredContent}>
                    <div className={styles.cardTopline}>
                      {featured.tag && <span className={styles.tag}>{featured.tag}</span>}
                      {featured.date && <time>{formatDate(featured.date)}</time>}
                    </div>
                    <h2>{featured.title}</h2>
                    {featured.excerpt && <p>{featured.excerpt}</p>}
                    <span className={styles.readLink}>Read article <span aria-hidden="true">↗</span></span>
                  </div>
                </Link>
              </div>
            )}

            {rest.length > 0 && (
              <div className={styles.archive}>
                <div className={styles.sectionHeading}>
                  <span>MORE FROM AYAKAUI</span>
                  <span className={styles.headingLine} />
                  <span className={styles.archiveCount}>{String(rest.length).padStart(2, "0")}</span>
                </div>
                <div className={styles.grid}>
                  {rest.map((post: any, index: number) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
                      {post.banner && (
                        <div className={styles.cardBanner}>
                          <img src={post.banner} alt="" loading="lazy" />
                        </div>
                      )}
                      <div className={styles.cardTopline}>
                        <span className={styles.cardNumber}>{String(index + 2).padStart(2, "0")}</span>
                        {post.tag && <span className={styles.tag}>{post.tag}</span>}
                      </div>
                      <h2>{post.title}</h2>
                      {post.excerpt && <p>{post.excerpt}</p>}
                      <div className={styles.cardFooter}>
                        {post.date && <time>{formatDate(post.date)}</time>}
                        <span className={styles.cardArrow} aria-hidden="true">↗</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
