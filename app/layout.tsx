import type { Metadata } from "next";
import "pretendard-gov/dist/web/variable/pretendardvariable-gov-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "YUHYEON BLOG",
  description: "웹 개발자 유현의 개발 기록",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
