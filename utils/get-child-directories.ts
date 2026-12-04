import { promises as fs } from "fs";

export async function getChildDirectories(
  parentPath: string,
): Promise<string[]> {
  try {
    const entries = await fs.readdir(parentPath, { withFileTypes: true });
    const directories = entries
      .filter((entry) => entry.isDirectory())
      // 라우트가 아닌 비공개 폴더(_), 라우트 그룹((, 동적 세그먼트([)는 제외
      .filter((entry) => !/^[_([]/.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => b.localeCompare(a));

    return directories;
  } catch (error) {
    console.error("Error reading directory:", error);
    return [];
  }
}
