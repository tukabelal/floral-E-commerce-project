import { readFileSync } from "node:fs";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const serverDir = path.join(here, "..");

// The catalogue is read-only and ships with the repo.
const productsFile = path.join(serverDir, "data", "products.json");

// Anything that changes at runtime (registered users) is written here.
// DATA_DIR lets the tests point this at a throwaway folder.
const usersFile = () =>
  path.join(process.env.DATA_DIR || path.join(serverDir, "data"), "users.json");

let productsCache;

export function readProducts() {
  if (!productsCache) {
    productsCache = JSON.parse(readFileSync(productsFile, "utf8"));
  }
  return productsCache;
}

export async function readUsers() {
  try {
    return JSON.parse(await readFile(usersFile(), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export async function writeUsers(users) {
  const file = usersFile();
  await mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.tmp`;
  await writeFile(temporary, `${JSON.stringify(users, null, 2)}\n`);
  await rename(temporary, file);
}
