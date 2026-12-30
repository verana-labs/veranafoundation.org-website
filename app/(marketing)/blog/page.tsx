import type { Metadata } from "next";
import Link from "next/link";
import { listPostsWithPreview } from "@/app/lib/blog";
import { AuthorByline } from "@/app/components/AuthorByline";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Announcements and the public record of the Verana Foundation: new members, grant rounds, spec releases and working-group milestones, partnerships, and incorporation updates.",
};

// ISR: rebuild from the source repo at most once an hour.
export const revalidate = 3600;

function formatDate(date: string): string {
  if (!date) return "";
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPage() {
  const posts = await listPostsWithPreview();

  return (
    <>
      <section className="band page-head">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="tag mb-4">Blog</p>
          <h1 className="display text-4xl sm:text-5xl leading-tight">
            Announcements and the public record
          </h1>
          <div className="accent-line mt-6" />
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {posts.length === 0 ? (
            <p className="text-muted">
              No posts yet. More to come as the Foundation incorporates and the
              working groups publish their milestones.
            </p>
          ) : (
            posts.map((p, i) => (
              <article
                key={p.slug}
                className={`post-row ${i === 0 ? "post-row-first" : ""}`}
              >
                {p.media && (
                  <div className="post-row-media">
                    {p.media.kind === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.media.url}
                        alt=""
                        loading={i === 0 ? undefined : "lazy"}
                      />
                    ) : (
                      <video src={`${p.media.url}#t=0.1`} preload="metadata" muted playsInline aria-hidden="true" />
                    )}
                  </div>
                )}
                <div className="post-row-text">
                  <p className="text-muted">
                    {p.tag}
                    {p.date ? ` · ${formatDate(p.date)}` : ""}
                  </p>
                  <h2 className="display">
                    <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                  </h2>
                  {p.excerpt && <p className="text-muted">{p.excerpt}</p>}
                  <AuthorByline
                    author={p.author}
                    avatar={p.authorAvatar}
                    social={p.authorSocial}
                    size={28}
                  />
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </>
  );
}
