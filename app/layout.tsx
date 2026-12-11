import type { Metadata } from "next";
import "./globals.css";
import { Gowun_Dodum } from "next/font/google";
import clsx from "clsx";
import { Header } from "./_components/header";
import { HeaderDataLayer } from "./_components/header-data-layer";
import { TableOfContentsAside } from "./_components/table-of-contents-aside";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/utils/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "산티아고 순례길 기록, 개발 로그, 일상과 이야기를 남기는 forestream의 개인 사이트",
  applicationName: SITE_NAME,
  authors: [
    { name: "forestream", url: "https://github.com/forestream" },
    { name: "forestream", url: "https://velog.io/@forestream" },
  ],
  creator: "forestream",
  verification: {
    google: "XsiJ2FeRFrJ6pyyR60lDQcbR8VTdh0HRizf-o78-fFo",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "ko_KR",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },
};

const gowunBatang = Gowun_Dodum({
  subsets: ["latin"],
  weight: "400",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={clsx(
          gowunBatang.className,
          "mx-auto max-w-[800px] px-4 [&_h1]:my-4 [&_h1]:text-2xl [&_h1,h2,h3]:font-bold [&_h2]:text-xl [&_h2,h3]:my-2 [&_p]:mb-2 [&_strong]:font-bold",
        )}
      >
        <HeaderDataLayer>
          <Header />
          {children}
          <TableOfContentsAside />
        </HeaderDataLayer>
      </body>
    </html>
  );
}
