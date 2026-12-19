"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";

import { posts } from "./posts";

const github = "https://github.com/yuhyeon99";

export default function Blog({ children }: { children?: React.ReactNode }) {
  const about = useRef<HTMLDialogElement>(null);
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
          <button onClick={() => about.current?.showModal()}>ABOUT</button>
        </nav>
        <label className="search">
          <Image src="/search.svg" alt="" width={20} height={20} />
          <input type="search" aria-label="게시글 검색" value={query}
            onChange={(event) => setQuery(event.target.value)} />
        </label>
      </header>
      {children && !query.trim() ? children : (
        <main>
          <h1 aria-live="polite"><span className="sr-only">YUHYEON BLOG 게시글 목록 </span>{results.length} {results.length === 1 ? "post" : "posts"}</h1>
          {results.map((post, index) => (
            <article className="post-preview" key={post.slug}>
              <div className="thumbnail">
                {post.image && <Image src={post.image} alt="" width={1672} height={941}
                  sizes="(max-width: 47.5rem) 92vw, 15rem" loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"} />}
              </div>
              <div className="copy">
                <time dateTime={post.date}>{post.date}</time>
                <h2>
                  <Link href={`/posts/${post.slug}`} onClick={() => setQuery("")}>
                    {post.title}
                  </Link>
                </h2>
                <p>{post.summary}</p>
              </div>
            </article>
          ))}
          {!results.length && <p className="empty">검색 결과가 없습니다.</p>}
        </main>
      )}
      <dialog ref={about} aria-label="블로그 소개">
        <form method="dialog"><button aria-label="닫기">×</button></form>
        <h2>YUHYEON BLOG</h2>
        <p>현재 준비 중인 페이지입니다.</p>
        <a href={github}>GitHub · yuhyeon99</a>
      </dialog>
    </>
  );
}
