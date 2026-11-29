import fs from "fs";
import path from "path";

const readPublicFile = (name: string): string =>
  fs.readFileSync(path.join(process.cwd(), "public", name), "utf8");

describe("production SEO metadata", () => {
  const html = readPublicFile("index.html");

  test("declares Marathi as the document language and allows indexing", () => {
    expect(html).toMatch(/<html lang="mr">/);
    expect(html).toMatch(/<meta\s+name="robots"\s+content="index,follow/);
    expect(html).toMatch(/<link rel="canonical" href="%REACT_APP_SITE_URL%"\s*\/>/);
  });

  test("includes complete Open Graph and Twitter preview tags", () => {
    expect(html).toMatch(/<meta property="og:type" content="website"\s*\/>/);
    expect(html).toMatch(/<meta property="og:site_name" content="Marathi Kosh"\s*\/>/);
    expect(html).toMatch(/<meta property="og:locale" content="mr_IN"\s*\/>/);
    expect(html).toMatch(/<meta property="og:url" content="%REACT_APP_SITE_URL%"\s*\/>/);
    expect(html).toMatch(/<meta property="og:image" content="%REACT_APP_SITE_URL%og-image.png"\s*\/>/);
    expect(html).toMatch(/<meta name="twitter:card" content="summary_large_image"\s*\/>/);
    expect(html).toMatch(/<meta name="twitter:image" content="%REACT_APP_SITE_URL%og-image.png"\s*\/>/);
  });

  test("includes favicon, manifest and structured data", () => {
    expect(html).toMatch(/<link rel="icon" href="%PUBLIC_URL%\/favicon.ico"\s*\/>/);
    expect(html).toMatch(/<link rel="icon" type="image\/png" href="%PUBLIC_URL%\/favicon.png"\s*\/>/);
    expect(html).toMatch(/<link rel="manifest" href="%PUBLIC_URL%\/manifest.json"\s*\/>/);
    expect(html).toMatch(/<script type="application\/ld\+json">/);
    expect(html).toMatch(/"@type":"WebSite"/);
    expect(html).toMatch(/"url":"%REACT_APP_SITE_URL%"/);
  });

  test("robots and sitemap support indexing of the canonical URL", () => {
    const robots = readPublicFile("robots.txt");
    const sitemap = readPublicFile("sitemap.xml");

    expect(robots).toMatch(/User-agent:\s*\*/);
    expect(robots).not.toMatch(/Disallow:\s*\//);
    expect(robots).toMatch(/Sitemap:\s*https:\/\/shirkerohit\.github\.io\/teach-marathi\/sitemap\.xml/);
    expect(sitemap).toMatch(/<loc>https:\/\/shirkerohit\.github\.io\/teach-marathi\/<\/loc>/);
  });
});
