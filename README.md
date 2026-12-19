This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 검색 노출 설정

홈 서버에서 빌드하기 전에 `.env.production.local` 또는 빌드 환경의
`SITE_URL`에 실제 공개 주소를 설정합니다. 예시는 `SITE_URL=https://blog.example.com`입니다.
사이트는 도메인 루트에서 서비스하는 구성입니다. Docker를 쓰면 이미지 빌드 중
`npm run build` 단계에도 이 값이 필요합니다.

- 주소를 바꾼 뒤에는 다시 빌드합니다. 미설정 시 대표 URL과 WebSite 데이터는 생략되고 사이트맵은 비어 있습니다.
- 임시 글을 실제 본문으로 교체한 뒤 공개합니다. 현재 목록의 글이 모두 사이트맵에 포함됩니다.
- 배포 후 `/robots.txt`와 `/sitemap.xml`의 주소를 확인하고 Google Search Console에서 소유권 확인 후 사이트맵을 제출합니다.
