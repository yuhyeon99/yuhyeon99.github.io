"use client";

import Link from "next/link";
import Image from "next/image";

import { posts } from "./posts";

const github = "https://github.com/yuhyeon99";

export default function Blog({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <header>
        <Link className="brand" href="/">YUHYEON BLOG<small>Web Developer</small></Link>
        <nav aria-label="주 메뉴">
          <a href={github} aria-label="GitHub"><Image src="/github.svg" alt="" width={24} height={24} /></a>
          <Link href="/" aria-current={children ? undefined : "page"}>HOME</Link>
        </nav>
      </header>
      {children ? children : (
        <main>
          <h1 aria-live="polite">{posts.length} {posts.length === 1 ? "post" : "posts"}</h1>
          {posts.map((post) => (
            <article className="post-preview" key={post.slug}>
              <div className="thumbnail">
                {post.image && <Image src={post.image} alt="" width={1672} height={941}
                  sizes="(max-width: 47.5rem) 92vw, 15rem" loading="eager" />}
              </div>
              <div className="copy">
                <time dateTime={post.date}>{post.date}</time>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
              </div>
            </article>
          ))}
        </main>
      )}
    </>
  );
}
