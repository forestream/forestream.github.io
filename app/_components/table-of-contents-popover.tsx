"use client";

import { SectionsRenderer } from "./sections-renderer";
import { useIsPostPage } from "./logs-provider";

/** 좁은 화면에서 헤더의 목차 버튼. 글 상세 페이지에서만 보인다. */
export function TableOfContentsPopover() {
  const isPostPage = useIsPostPage();
  if (!isPostPage) return null;

  return (
    <>
      <button
        popoverTarget="table-of-contents"
        className="anchor-[--table-of-contents] cursor-pointer rounded px-2 py-1 transition-colors duration-200 hover:bg-slate-100 xl:hidden"
      >
        목차
      </button>
      <div
        popover="auto"
        id="table-of-contents"
        className="position-anchor-[--table-of-contents] top-[calc(anchor(bottom)+8px)] left-[anchor(left)] overflow-visible"
      >
        <ul className="p-2 shadow-md shadow-slate-800">
          <SectionsRenderer />
        </ul>
      </div>
    </>
  );
}
