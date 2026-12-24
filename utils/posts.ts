import type { Metadata } from "next";
import { join } from "path";
import { getChildDirectories } from "./get-child-directories";
import { createMetadata, SITE_NAME, SITE_URL } from "./metadata";

export const SECTIONS = {
  "dev-logs": { label: "데브 로그" },
  travel: { label: "여행" },
} as const;

export type Section = keyof typeof SECTIONS;

export type PostInfo = {
  section: Section;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  datePublished: string;
  /** YYYY-MM-DD, 내용을 고쳤을 때만 */
  dateModified?: string;
};

export type Post = PostInfo & { slug: string; path: string };

/**
 * 글 목록·사이트맵·RSS·JSON-LD에 쓰이는 글 정보.
 * app/posts 아래에 새 글 디렉터리를 만들면 여기에도 항목을 추가한다.
 */
const POSTS: Record<string, PostInfo> = {
  "next-cache": {
    section: "dev-logs",
    title: "Next Cache",
    description:
      "Next.js가 관리하는 4가지 캐시(Request Memoization, Data Cache, Full Route Cache, Router Cache)의 동작을 빌드 결과로 확인하며 정리한 글",
    datePublished: "2025-10-26",
  },
  "view-transition": {
    section: "dev-logs",
    title: "View Transition",
    description:
      "View Transition API를 바닐라 JS로 직접 사용해 보며 정리한 글. startViewTransition, 깜빡임 문제, Promise 활용, MPA 페이지 전환 예시 포함",
    datePublished: "2025-11-02",
  },
  "forestream-convention": {
    section: "dev-logs",
    title: "Forestream Convention",
    description:
      "1년간 프론트엔드 실무를 하며 정립한 개인 컨벤션. UI 컴포넌트 세분화, 컴포넌트 뎁스 최소화, React Context 활용, kebab-case 파일명",
    datePublished: "2026-04-25",
  },
  "allowed-ip-infra": {
    section: "dev-logs",
    title: "허용 IP 기능의 인프라 구조",
    description:
      "승인된 IP에서만 로그인되는 기능을 만들며, CloudFront·ALB·nginx·API를 거치는 동안 진짜 접속 IP를 믿을 수 있게 만든 구조를 정리한 글",
    datePublished: "2026-12-25",
  },
  santiago: {
    section: "travel",
    title: "산티아고 순례길 800km, 35일의 기록",
    description:
      "2023년 9월, 생장피드포르에서 산티아고 데 콤포스텔라까지 프랑스길 800km를 35일간 걸은 순례 기록. 팜플로나, 부르고스, 레온 등 마을별 숙소와 일상, 사진.",
    datePublished: "2025-08-10",
  },
};

export function getPost(slug: string): Post {
  const info = POSTS[slug];
  if (!info) {
    throw new Error(`utils/posts.ts에 ${slug} 정보가 없습니다.`);
  }
  return { ...info, slug, path: `/posts/${slug}` };
}

/** app/posts에 실제로 있는 글을 최신순으로 반환 */
export async function getAllPosts(): Promise<Post[]> {
  const slugs = await getChildDirectories(join(process.cwd(), "app", "posts"));
  return slugs
    .map((slug) => getPost(slug))
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function createPostMetadata(slug: string): Metadata {
  const post = getPost(slug);
  return createMetadata({
    title: post.title,
    description: post.description,
    path: post.path,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
  });
}

export function createPostJsonLd(slug: string) {
  const post = getPost(slug);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    url: `${SITE_URL}${post.path}`,
    mainEntityOfPage: `${SITE_URL}${post.path}`,
    inLanguage: "ko",
    author: {
      "@type": "Person",
      name: SITE_NAME,
      url: "https://github.com/forestream",
    },
  };
}

export function formatDate(date: string) {
  return date.replaceAll("-", ".");
}
