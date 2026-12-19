import type { MetadataRoute } from "next";
import { posts } from "./posts";
import { origin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return [
    { url: origin + "/" },
    ...posts.map(({ slug }) => ({ url: origin + "/posts/" + slug })),
  ];
}
