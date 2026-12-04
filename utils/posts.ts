import type { Metadata } from "next";
import { join } from "path";
import { getChildDirectories } from "./get-child-directories";
import { createMetadata, SITE_NAME, SITE_URL } from "./metadata";

export const SECTIONS = {
  "dev-logs": { title: "Dev Logs", label: "데브 로그" },
  "daily-logs": { title: "Daily Logs", label: "데일리 로그" },
  stories: { title: "Stories", label: "이야기" },
} as const;

export type Section = keyof typeof SECTIONS;

export type PostInfo = {
  title: string;
  description: string;
  /** YYYY-MM-DD */
  datePublished: string;
  /** YYYY-MM-DD, 내용을 고쳤을 때만 */
  dateModified?: string;
};

export type Post = PostInfo & { section: Section; slug: string; path: string };

/**
 * 글 목록·메뉴·사이트맵·RSS·JSON-LD에 쓰이는 글 정보.
 * 새 글 디렉터리를 만들면 여기에도 항목을 추가한다.
 */
const POSTS: Record<Section, Record<string, PostInfo>> = {
  "dev-logs": {
    "next-cache": {
      title: "Next Cache",
      description:
        "Next.js가 관리하는 4가지 캐시(Request Memoization, Data Cache, Full Route Cache, Router Cache)의 동작을 빌드 결과로 확인하며 정리한 글",
      datePublished: "2025-10-26",
    },
    "view-transition": {
      title: "View Transition",
      description:
        "View Transition API를 바닐라 JS로 직접 사용해 보며 정리한 글. startViewTransition, 깜빡임 문제, Promise 활용, MPA 페이지 전환 예시 포함",
      datePublished: "2025-11-02",
    },
    "forestream-convention": {
      title: "Forestream Convention",
      description:
        "1년간 프론트엔드 실무를 하며 정립한 개인 컨벤션. UI 컴포넌트 세분화, 컴포넌트 뎁스 최소화, React Context 활용, kebab-case 파일명",
      datePublished: "2026-04-25",
    },
  },
  "daily-logs": {
    "251012": {
      title: "GitHub Actions 배포 시 PATH 문제",
      description:
        "GitHub Actions로 Ubuntu 서버에 SSH 배포할 때 pm2: command not found가 나는 이유. Actions가 실행하는 터미널에는 서버의 PATH가 없어 yml에서 직접 추가해야 한다.",
      datePublished: "2025-10-12",
    },
  },
  stories: {
    "251217": {
      title: "이야기 251217",
      description:
        "북한의 선전포고와 전쟁 재개, 예비군 소집. 전시 속에서도 평소처럼 이어지는 하루하루를 그린 짧은 이야기.",
      datePublished: "2025-12-17",
    },
  },
};

export function getPost(section: Section, slug: string): Post {
  const info = POSTS[section][slug];
  if (!info) {
    throw new Error(`utils/posts.ts에 ${section}/${slug} 정보가 없습니다.`);
  }
  return { ...info, section, slug, path: `/${section}/${slug}` };
}

/** 섹션 디렉터리에 실제로 있는 글을 최신순으로 반환 */
export async function getPosts(section: Section): Promise<Post[]> {
  const slugs = await getChildDirectories(join(process.cwd(), "app", section));
  return slugs
    .map((slug) => getPost(section, slug))
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export async function getAllPosts(): Promise<Post[]> {
  const posts = await Promise.all(
    (Object.keys(SECTIONS) as Section[]).map((section) => getPosts(section)),
  );
  return posts
    .flat()
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function createPostMetadata(section: Section, slug: string): Metadata {
  const post = getPost(section, slug);
  return createMetadata({
    title: post.title,
    description: post.description,
    path: post.path,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
  });
}

export function createPostJsonLd(section: Section, slug: string) {
  const post = getPost(section, slug);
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
