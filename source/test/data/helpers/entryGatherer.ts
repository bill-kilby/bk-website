import { readdirSync } from "fs";
import { readFile } from "fs/promises";
import { join } from "path";

const basePath = join(process.cwd(), "public", "repositories");

export async function getEntriesInFolder<T>(type: string): Promise<T[]> {
  const folderPath = join(basePath, type);
  const filePaths = getFilePathsInFolder(folderPath);

  return Promise.all(filePaths.map((path) => toSchema<T>(path)));
}

function getFilePathsInFolder(path: string): string[] {
  return readdirSync(path, { withFileTypes: true })
    .filter((v) => v.isFile())
    .map((v) => join(path, v.name));
}

async function toSchema<T>(path: string): Promise<T> {
  const json = await readFile(path, "utf-8");
  return JSON.parse(json) as T;
}
