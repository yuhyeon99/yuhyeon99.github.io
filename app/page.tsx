import type { Metadata } from "next";
import Blog from "./blog";
import { absoluteUrl, description, JsonLd, siteName } from "./site";

const url = absoluteUrl("/");

export const metadata: Metadata = {
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName,
    title: siteName,
    description,
    url,
  },
};

export default function Home() {
  return (
    <>
      {url && <JsonLd data={{ "@type": "WebSite", name: siteName, url, inLanguage: "ko" }} />}
      <Blog />
    </>
  );
}
