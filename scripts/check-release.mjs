import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const placeholder = ["REPLACE", "WITH", "YOUR", "REPO"].join("_");
const failures = [];
const scannedFiles = [];

const fail = (message) => failures.push(message);
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const exists = (relativePath) => fs.existsSync(path.join(root, relativePath));

const textExtensions = new Set([
  ".css",
  ".env",
  ".html",
  ".json",
  ".md",
  ".mjs",
  ".ts",
  ".tsx",
  ".txt",
  ".xml",
  ".yaml",
  ".yml",
]);

const skippedDirectories = new Set(["node_modules", ".git", "build", "coverage"]);

const walk = (relativeDir) => {
  const absoluteDir = path.join(root, relativeDir);
  if (!fs.existsSync(absoluteDir)) return;

  fs.readdirSync(absoluteDir, { withFileTypes: true }).forEach((entry) => {
    const relativePath = path.join(relativeDir, entry.name);
    if (entry.isDirectory()) {
      if (!skippedDirectories.has(entry.name)) walk(relativePath);
      return;
    }
    if (textExtensions.has(path.extname(entry.name))) scannedFiles.push(relativePath);
  });
};

["src", "public", "scripts", ".github"].forEach(walk);
[
  ".env.example",
  "CONTRIBUTING.md",
  "LICENSE",
  "README.md",
  "package.json",
  "package-lock.json",
].forEach((file) => {
  if (exists(file)) scannedFiles.push(file);
});

scannedFiles.forEach((relativePath) => {
  const absolutePath = path.join(root, relativePath);
  if (!fs.statSync(absolutePath).isFile()) return;
  const content = fs.readFileSync(absolutePath, "utf8");
  if (content.includes(placeholder)) {
    fail(`${relativePath}: still contains ${placeholder}`);
  }
});

const license = read("LICENSE");
if (!license.includes("MIT License")) fail("LICENSE: missing MIT License title");
if (!license.includes("Copyright (c) 2026 Rohit Shirke")) {
  fail("LICENSE: missing expected copyright line");
}

const pkg = JSON.parse(read("package.json"));
if (pkg.license !== "MIT") fail("package.json: license must be MIT");
if (pkg.homepage !== ".") fail("package.json: homepage must be '.' for GitHub Pages");
if (!pkg.scripts?.verify?.includes("npm run check:release")) {
  fail("package.json: verify must run check:release");
}

const requiredFiles = [
  ".github/workflows/deploy.yml",
  "public/favicon.ico",
  "public/favicon.png",
  "public/og-image.png",
  "public/robots.txt",
  "public/sitemap.xml",
];
requiredFiles.forEach((file) => {
  if (!exists(file)) fail(`${file}: required release file is missing`);
});

const envExample = read(".env.example");
if (!envExample.includes("REACT_APP_SITE_URL=https://shirkerohit.github.io/marathi-kosh/")) {
  fail(".env.example: canonical site URL is missing or incorrect");
}
if (!envExample.includes("REACT_APP_GITHUB_REPO_URL=https://github.com/shirkerohit/marathi-kosh")) {
  fail(".env.example: GitHub repository URL is missing or incorrect");
}

const workflow = read(".github/workflows/deploy.yml");
if (!workflow.includes("npm run verify")) fail("deploy workflow: verify step is missing");
if (!workflow.includes("actions/deploy-pages@v4")) {
  fail("deploy workflow: deploy-pages@v4 is missing");
}
if (!workflow.includes("REACT_APP_SITE_URL: https://shirkerohit.github.io/marathi-kosh/")) {
  fail("deploy workflow: canonical site URL env is missing or incorrect");
}
if (!workflow.includes("REACT_APP_GITHUB_REPO_URL: https://github.com/shirkerohit/marathi-kosh")) {
  fail("deploy workflow: GitHub repository URL env is missing or incorrect");
}

if (failures.length > 0) {
  console.error(`Release readiness check failed (${failures.length} issue${failures.length === 1 ? "" : "s"}):`);
  failures.forEach((message) => console.error(`  ${message}`));
  process.exit(1);
}

console.log(`Release readiness check passed. Scanned ${scannedFiles.length} text files.`);
