import { notFound } from "next/navigation";
import Blog from "../../blog";
import { posts } from "../../posts";
import styles from "./post.module.css";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

type PostProps = Pick<PageProps<"/posts/[slug]">, "params">;

export default async function PostPage({ params }: PostProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <Blog>
      <main className={styles.detail}>
        <article>
          <h1>{post.title}</h1>
          <time dateTime={post.date}>{post.date}</time>
          <p>{post.summary}</p>
        </article>
      </main>
    </Blog>
  );
}
