import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
};

export default function NotFound() {
  return (
    <main>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소가 바뀌었거나 삭제된 페이지일 수 있습니다.</p>
      <Link href="/" className="underline">
        홈으로 돌아가기
      </Link>
    </main>
  );
}
