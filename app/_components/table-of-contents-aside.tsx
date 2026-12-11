"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useIsPostPage } from "./logs-provider";

/** 넓은 화면(xl 이상)에서 본문 오른쪽에 펼쳐 두는 목차 */
export function TableOfContentsAside() {
  const pathname = usePathname();
  const isPostPage = useIsPostPage();
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const nextHeadings = Array.from(
      document.querySelectorAll<HTMLElement>("h1, h2"),
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHeadings(nextHeadings);

    // 화면 상단(헤더 아래)을 지나간 마지막 제목을 현재 섹션으로 표시
    const updateActive = () => {
      // 페이지 끝까지 내리면 마지막 섹션이 기준선에 닿지 못하므로 마지막 제목을 선택
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1;
      if (atBottom) {
        setActive(nextHeadings.at(-1) ?? null);
        return;
      }
      // globals.css의 scroll-margin-top(4rem)보다 약간 아래를 기준선으로 사용
      const passed = nextHeadings.filter(
        (heading) => heading.getBoundingClientRect().top <= 72,
      );
      setActive(passed.at(-1) ?? nextHeadings[0] ?? null);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  if (!isPostPage || headings.length === 0) return null;

  return (
    <aside className="fixed top-16 left-[calc(50%+416px)] hidden max-h-[calc(100vh-5rem)] w-52 overflow-y-auto border-l border-slate-300 py-1 pl-3 text-sm xl:block">
      <p className="mb-2 font-bold">목차</p>
      <ul>
        {headings.map((heading, index) => {
          const className = clsx(
            "block cursor-pointer py-0.5 text-left leading-snug text-slate-500 hover:text-slate-900 hover:underline",
            heading.tagName === "H2" && "pl-2",
            heading === active && "font-bold text-slate-900",
          );
          return (
            <li key={`${index}-${heading.textContent}`}>
              {heading.id ? (
                <a
                  href={`#${heading.id}`}
                  onClick={(event) => {
                    // 새 탭/창 열기 등 수정키 클릭은 브라우저 기본 동작에 맡김
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey ||
                      event.button !== 0
                    ) {
                      return;
                    }
                    event.preventDefault();
                    heading.scrollIntoView({ behavior: "smooth" });
                    history.replaceState(null, "", `#${heading.id}`);
                  }}
                  className={className}
                >
                  {heading.textContent}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => heading.scrollIntoView({ behavior: "smooth" })}
                  className={className}
                >
                  {heading.textContent}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
