import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const STORE_DIR = path.join(process.cwd(), ".smartstudy-store");
const STORE_PATH = path.join(STORE_DIR, "welcome-emails.json");

async function ensureStore() {
  await mkdir(STORE_DIR, { recursive: true });

  try {
    await readFile(STORE_PATH, "utf8");
  } catch {
    await writeFile(STORE_PATH, JSON.stringify({}), "utf8");
  }
}

async function readSentEmails() {
  await ensureStore();

  try {
    const raw = await readFile(STORE_PATH, "utf8");
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    return {};
  }
}

async function writeSentEmails(sent: Record<string, string>) {
  await ensureStore();
  await writeFile(STORE_PATH, JSON.stringify(sent, null, 2), "utf8");
}

export async function hasWelcomeEmailBeenSent(email: string) {
  const sent = await readSentEmails();
  return Boolean(sent[email.toLowerCase()]);
}

export async function markWelcomeEmailSent(email: string) {
  const sent = await readSentEmails();
  sent[email.toLowerCase()] = new Date().toISOString();
  await writeSentEmails(sent);
}
