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

async function PostContent({ params }: PostProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <h1>{post.title}</h1>
      <time dateTime={post.date}>{post.date}</time>
      <p>{post.summary}</p>
    </article>
  );
}
