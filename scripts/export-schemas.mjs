import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const schemasModule = await import(pathToFileURL(resolve(rootDir, "dist/src/schemas/schemas.js")).href);
const outputDir = resolve(rootDir, "dist/schemas");

await mkdir(outputDir, { recursive: true });

await Promise.all(
  Object.entries(schemasModule.modelSchemas).map(([name, schema]) =>
    writeFile(resolve(outputDir, `${name}.json`), `${JSON.stringify(schema, null, 2)}\n`)
  )
);
