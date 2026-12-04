import type { Metadata } from "next";

export const SITE_URL = "https://forestream.github.io";
export const SITE_NAME = "forestream";
export const DEFAULT_OG_IMAGE = "/images/viloria-rainbow.jpg";

/** 사이트맵에서 제외하고 noindex 처리하는 경로 */
export const NOINDEX_PATHS = [
  "/lab",
  "/books/miracle",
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
}: {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  images?: string[];
  noindex?: boolean;
}): Metadata {
  const ogTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const ogImages = images ?? [DEFAULT_OG_IMAGE];
  return {
    ...(title !== undefined && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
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
