import { mkdir, copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "www");

await mkdir(output, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js"]) {
  await copyFile(resolve(root, file), resolve(output, file));
}

// app.js is an ES module and imports this local engine. Capacitor only
// packages files inside www, so the dependency must be copied as well.
const simulatorOutput = resolve(output, "simulator");
await mkdir(simulatorOutput, { recursive: true });
await copyFile(
  resolve(root, "simulator/order-engine.js"),
  resolve(simulatorOutput, "order-engine.js")
);

console.log("Web assets and local simulator modules copied to www/ for Capacitor.");
