import { mkdir, copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "www");

await mkdir(output, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js"]) {
  await copyFile(resolve(root, file), resolve(output, file));
}

console.log("Web assets copied to www/ for Capacitor.");
