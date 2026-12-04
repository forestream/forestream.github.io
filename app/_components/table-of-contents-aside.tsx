"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

/** 넓은 화면(xl 이상)에서 본문 오른쪽에 펼쳐 두는 목차 */
export function TableOfContentsAside() {
  const pathname = usePathname();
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
      const passed = nextHeadings.filter(
        (heading) => heading.getBoundingClientRect().top <= 120,
      );
      setActive(passed.at(-1) ?? nextHeadings[0] ?? null);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  if (headings.length === 0) return null;

  return (
    <aside className="fixed top-16 left-[calc(50%+416px)] hidden max-h-[calc(100vh-5rem)] w-52 overflow-y-auto border-l border-slate-300 py-1 pl-3 text-sm xl:block">
      <p className="mb-2 font-bold">목차</p>
      <ul>
        {headings.map((heading) => (
          <li key={heading.id + heading.textContent}>
            <a
              href={heading.id ? `#${heading.id}` : undefined}
              onClick={(event) => {
                event.preventDefault();
                heading.scrollIntoView({ behavior: "smooth" });
                if (heading.id) {
                  history.replaceState(null, "", `#${heading.id}`);
                }
              }}
              className={clsx(
                "block cursor-pointer py-0.5 leading-snug text-slate-500 hover:text-slate-900 hover:underline",
                heading.tagName === "H2" && "pl-2",
                heading === active && "font-bold text-slate-900",
              )}
            >
              {heading.textContent}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
