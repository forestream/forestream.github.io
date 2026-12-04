"use client";

import { createContext } from "react";
import { useContext } from "react";

export type LogItem = { path: string; title: string };

type Logs = {
  dailyLogs: LogItem[];
  devLogs: LogItem[];
  stories: LogItem[];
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
