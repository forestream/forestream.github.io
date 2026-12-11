"use client";

import { createContext } from "react";
import { useContext } from "react";
import { usePathname } from "next/navigation";

type Logs = {
  /** 모든 글 상세 페이지 경로 */
  postPaths: string[];
};

const LogsContext = createContext<Logs | null>(null);

export function LogsProvider({
  logs,
  children,
}: {
  logs: Logs;
  children: React.ReactNode;
}) {
  return <LogsContext.Provider value={logs}>{children}</LogsContext.Provider>;
}
export function useLogs() {
  const logs = useContext(LogsContext);
  if (!logs) {
    throw new Error("useLogs must be used within a LogsProvider");
  }
  return logs;
}

/** 현재 페이지가 글 상세 페이지인지 */
export function useIsPostPage() {
  const pathname = usePathname();
  const { postPaths } = useLogs();
  return postPaths.includes(pathname);
}
