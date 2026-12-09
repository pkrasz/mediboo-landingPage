// Runs after `next build` (npm "postbuild"). See src/app/(en)/page-not-found/page.tsx.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";

const source = "out/page-not-found/index.html";

if (!existsSync(source)) {
  console.error(`copy-404: ${source} not found, keeping the default Next.js 404`);
  process.exit(1);
}

copyFileSync(source, "out/404.html");
mkdirSync("out/404", { recursive: true });
copyFileSync(source, "out/404/index.html");
console.log("copy-404: out/404.html <- page-not-found");
