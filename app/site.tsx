export const siteName = "YUHYEON BLOG";
export const author = "김유현";
export const description = "웹 기술 전반에 관심이 많은 개발자 김유현입니다. 직접 만들고 실험하며 배운 것과 개발 과정에서 마주한 문제를 어떻게 해결했는지 기록합니다.";

// Set the public origin before building for deployment.
export const origin = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;

export function absoluteUrl(path: string) {
  return origin ? new URL(path, origin).href : undefined;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data })
          .replace(/</g, "\\u003c"),
      }}
    />
  );
}
