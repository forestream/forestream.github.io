import { LogsProvider } from "./logs-provider";
import { getPosts, type Post } from "@/utils/posts";

const toItem = ({ path, title }: Post) => ({ path, title });

export async function HeaderDataLayer({
  children,
}: {
  children: React.ReactNode;
}) {
  const [dailyLogs, devLogs, stories] = await Promise.all([
    getPosts("daily-logs"),
    getPosts("dev-logs"),
    getPosts("stories"),
  ]);
  return (
    <LogsProvider
      logs={{
        dailyLogs: dailyLogs.map(toItem),
        devLogs: devLogs.map(toItem),
        stories: stories.map(toItem),
      }}
    >
      {children}
    </LogsProvider>
  );
}
