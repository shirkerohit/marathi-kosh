import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const buildDir = path.join(root, "build");
const html = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");

const requiredPatterns = [
  /<html lang="mr">/,
  /<link rel="canonical" href="https:\/\/shirkerohit\.github\.io\/teach-marathi\/"\s*\/>/,
  /property="og:image" content="https:\/\/shirkerohit\.github\.io\/teach-marathi\/og-image\.png"/,
  /name="twitter:card" content="summary_large_image"/,
  /"@type":"WebSite"/,
  /"url":"https:\/\/shirkerohit\.github\.io\/teach-marathi\/"/,
];

const missing = requiredPatterns.filter((pattern) => !pattern.test(html));
if (missing.length > 0) {
  console.error("SEO build check failed. Missing patterns:");
  missing.forEach((pattern) => console.error(`  ${pattern.source}`));
  process.exit(1);
}

if (/%PUBLIC_URL%|%REACT_APP_/.test(html)) {
  console.error("SEO build check failed. Unresolved build-time placeholders remain in index.html.");
  process.exit(1);
}

const requiredAssets = [
  "favicon.ico",
  "favicon.png",
  "og-image.png",
  "manifest.json",
  "robots.txt",
  "sitemap.xml",
];

const missingAssets = requiredAssets.filter(
  (asset) => !fs.existsSync(path.join(buildDir, asset)),
);
if (missingAssets.length > 0) {
  console.error("SEO build check failed. Missing assets:");
  missingAssets.forEach((asset) => console.error(`  ${asset}`));
  process.exit(1);
}

console.log("SEO build check passed.");
