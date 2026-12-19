import type { Metadata } from "next";
import { absoluteUrl, author, JsonLd, siteName } from "../../site";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Blog from "../../blog";
import { posts } from "../../posts";
import styles from "./post.module.css";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

type PostProps = Pick<PageProps<"/posts/[slug]">, "params">;

export default function PostPage({ params }: PostProps) {
  return (
    <Blog>
      <main className={styles.detail}>
        <Suspense fallback={<div role="status">글을 불러오는 중입니다…</div>}>
          <PostContent params={params} />
        </Suspense>
      </main>
    </Blog>
  );
}

async function getPost(params: PostProps["params"]) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: PostProps): Promise<Metadata> {
  const post = await getPost(params);
  const url = absoluteUrl(`/posts/${post.slug}`);
  const image = post.image && absoluteUrl(post.image);
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      siteName,
      locale: "ko_KR",
      url,
      publishedTime: post.date,
      images: image ? [image] : undefined,
    },
  };
}

async function PostContent({ params }: PostProps) {
  const post = await getPost(params);

  return (
    <article>
      <JsonLd data={{
        "@type": "BlogPosting",
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        author: { "@type": "Person", name: author, url: "https://github.com/yuhyeon99" },
        mainEntityOfPage: absoluteUrl(`/posts/${post.slug}`),
        image: post.image && absoluteUrl(post.image),
        inLanguage: "ko",
      }} />
      <h1>{post.title}</h1>
      <time dateTime={post.date}>{post.date}</time>
      <p>{post.summary}</p>
    </article>
  );
}
