import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — Jason Li",
  description: "Notes on things learned along the way.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <div className="page-header">
        <h1>Blog</h1>
        <p className="page-kana" lang="ja" aria-hidden="true">
          ブログ
        </p>
        <p className="lead">A record of the stuff I&apos;ve learned.</p>
      </div>

      <section className="section">
        {posts.length === 0 ? (
          <p>No posts yet — check back soon.</p>
        ) : (
          <ul className="post-list">
            {posts.map((post) => (
              <li className="post-item" key={post.slug}>
                <Link href={`/blog/${post.slug}/`}>
                  <span className="post-date">{formatDate(post.date)}</span>
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
