import type { Metadata } from "next";

export const SITE_URL = "https://forestream.github.io";
export const SITE_NAME = "forestream";
export const DEFAULT_OG_IMAGE = "/images/og-default.jpg";

/** 사이트맵에서 제외하고 noindex 처리하는 경로 */
export const NOINDEX_PATHS = [
  "/lab",
  "/dev-logs/view-transition/example",
  "/dev-logs/view-transition/example/child",
];

/**
 * 페이지별 메타데이터 생성.
 * openGraph/twitter는 세그먼트 간 얕게 병합(덮어쓰기)되므로
 * 페이지마다 title/description/url을 함께 채워준다.
 */
export function createMetadata({
  title,
  description,
  path,
  type = "website",
  images,
  noindex = false,
  publishedTime,
  modifiedTime,
}: {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  images?: string[];
  noindex?: boolean;
  /** type이 article일 때 og:article:published_time */
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const ogTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const ogImages = images ?? [DEFAULT_OG_IMAGE];
  return {
    ...(title !== undefined && { title }),
    description,
    // alternates도 세그먼트 간 덮어쓰기되므로 RSS 링크를 함께 넣는다
    alternates: {
      canonical: path,
      types: {
        "application/rss+xml": [{ url: "/feed.xml", title: SITE_NAME }],
      },
    },
    openGraph: {
      type,
      ...(type === "article" && {
        publishedTime,
        modifiedTime: modifiedTime ?? publishedTime,
      }),
      siteName: SITE_NAME,
      locale: "ko_KR",
      url: path,
      title: ogTitle,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ogImages,
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
