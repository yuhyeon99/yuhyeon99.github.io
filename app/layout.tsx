import type { Metadata } from "next";
import "pretendard-gov/dist/web/variable/pretendardvariable-gov-dynamic-subset.css";
import { author, description, siteName } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description,
  authors: [{ name: author, url: "https://github.com/yuhyeon99" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
