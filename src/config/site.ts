export type SiteConfig = {
  authorName: string;
  authorUrl: string;
  authorTagline: string;
  githubRepoUrl: string;
};

const DEFAULTS: SiteConfig = {
  authorName: "रोहित शिर्के",
  authorUrl: "https://shirkerohit.github.io",
  authorTagline: "मराठीसाठी, मराठीच्या प्रेमातून",
  githubRepoUrl: "https://github.com/shirkerohit/marathi-kosh",
};

const readEnv = (key: keyof NodeJS.ProcessEnv & string, fallback: string): string => {
  const value = process.env[key];
  return value && value.trim() ? value.trim() : fallback;
};

const trimTrailingSlashes = (value: string): string => value.replace(/\/+$/, "");

const toRepoBaseUrl = (value: string): string =>
  trimTrailingSlashes(value).replace(/\/issues(?:\/new)?$/, "");

const githubRepoUrl = toRepoBaseUrl(readEnv("REACT_APP_GITHUB_REPO_URL", DEFAULTS.githubRepoUrl));

export const siteConfig: SiteConfig = Object.freeze({
  authorName: readEnv("REACT_APP_AUTHOR_NAME", DEFAULTS.authorName),
  authorUrl: readEnv("REACT_APP_AUTHOR_URL", DEFAULTS.authorUrl),
  authorTagline: readEnv("REACT_APP_AUTHOR_TAGLINE", DEFAULTS.authorTagline),
  githubRepoUrl,
});

export const sourceIssueUrl = `${githubRepoUrl}/issues/new`;
