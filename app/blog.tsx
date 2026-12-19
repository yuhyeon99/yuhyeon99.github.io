"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import { posts } from "./posts";

const github = "https://github.com/yuhyeon99";

export default function Blog({ children }: { children?: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const results = posts.filter(({ title, summary }) =>
    (title + " " + summary).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <header>
        <Link onClick={() => setQuery("")} className="brand" href="/">YUHYEON BLOG<small>Web Developer</small></Link>
        <nav aria-label="주 메뉴">
          <a href={github} aria-label="GitHub"><Image src="/github.svg" alt="" width={24} height={24} /></a>
          <Link onClick={() => setQuery("")} href="/" aria-current={children ? undefined : "page"}>HOME</Link>
        </nav>
        <label className="search">
          <Image src="/search.svg" alt="" width={20} height={20} />
          <input type="search" aria-label="게시글 검색" value={query}
            onChange={(event) => setQuery(event.target.value)} />
        </label>
      </header>
      {children && !query.trim() ? children : (
        <main>
          <h1 aria-live="polite">{results.length} {results.length === 1 ? "post" : "posts"}</h1>
          {results.map((post) => (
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
          {!results.length && <p className="empty">검색 결과가 없습니다.</p>}
        </main>
      )}
    </>
  );
}
