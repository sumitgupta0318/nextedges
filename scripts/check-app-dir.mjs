import fs from "node:fs";
import path from "node:path";

const cwd = process.cwd();
const appPath = path.join(cwd, "app");
const looksLikeAppRouterRoot =
  fs.existsSync(path.join(cwd, "layout.tsx")) &&
  fs.existsSync(path.join(cwd, "page.tsx"));

console.log("Build cwd:", cwd);

if (fs.existsSync(appPath)) {
  const stat = fs.lstatSync(appPath);
  if (stat.isDirectory()) {
    console.log("OK: app/ directory found at", appPath);
    process.exit(0);
  }

  console.error(`\nBuild check failed: "${appPath}" exists but is NOT a directory.`);
  console.error(
    "That causes: ENOTDIR: not a directory, scandir '.../app'\n" +
      "Fix: in the Git repo / deploy files, make sure `app` is a folder (with layout.tsx inside), not a file. Then redeploy with Clear Cache.\n"
  );
  process.exit(1);
}

if (looksLikeAppRouterRoot) {
  console.error("\nBuild check failed: Vercel Root Directory is set incorrectly.");
  console.error(
    "You are building inside the `app/` folder itself (found layout.tsx + page.tsx here).\n" +
      "Fix in Vercel → Project Settings → General → Root Directory:\n" +
      "  - leave it EMPTY if package.json is at the repo root\n" +
      "  - or set it to `nexusedge` if the repo root is the parent folder\n" +
      "Do NOT set Root Directory to `app`.\n" +
      "Then Redeploy → Clear Cache.\n"
  );
  process.exit(1);
}

console.error(`\nBuild check failed: missing "${appPath}".`);
console.error(
  "Vercel must build from the folder that contains package.json AND the app/ directory.\n" +
    "Fix Root Directory in Vercel settings, then redeploy with Clear Cache.\n"
);
process.exit(1);
