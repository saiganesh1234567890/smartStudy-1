import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const STORE_DIR = path.join(process.cwd(), ".smartstudy-store");
const STORE_PATH = path.join(STORE_DIR, "user-points.json");

async function ensureStore() {
  await mkdir(STORE_DIR, { recursive: true });

  try {
    await readFile(STORE_PATH, "utf8");
  } catch {
    await writeFile(STORE_PATH, JSON.stringify({}), "utf8");
  }
}

async function readPoints() {
  await ensureStore();

  try {
    const raw = await readFile(STORE_PATH, "utf8");
    return JSON.parse(raw) as Record<string, number>;
  } catch {
    return {};
  }
}

async function writePoints(points: Record<string, number>) {
  await ensureStore();
  await writeFile(STORE_PATH, JSON.stringify(points, null, 2), "utf8");
}

export async function getStoredUserPoints(userId: string) {
  const points = await readPoints();
  return points[userId] ?? 0;
}

export async function addStoredUserPoints(userId: string, amount: number) {
  const points = await readPoints();
  points[userId] = Math.max(0, Math.round((points[userId] ?? 0) + amount));
  await writePoints(points);
  return points[userId];
}
