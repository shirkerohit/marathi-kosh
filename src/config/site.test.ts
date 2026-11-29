export { };

const AUTHOR_ENV_KEYS = [
  "REACT_APP_AUTHOR_NAME",
  "REACT_APP_AUTHOR_URL",
  "REACT_APP_AUTHOR_TAGLINE",
  "REACT_APP_GITHUB_REPO_URL",
] as const;

const originalEnv = { ...process.env };

const clearAuthorEnv = () => {
  AUTHOR_ENV_KEYS.forEach((key) => {
    delete process.env[key];
  });
};

type SiteConfigModule = {
  siteConfig: {
    authorName: string;
    authorUrl: string;
    authorTagline: string;
    githubRepoUrl: string;
  };
  sourceIssueUrl: string;
};

const loadConfig = (): SiteConfigModule => {
  let loaded: SiteConfigModule | undefined;
  jest.isolateModules(() => {
    loaded = require("./site") as SiteConfigModule;
  });
  if (!loaded) {
    throw new Error("Failed to load site config");
  }
  return loaded;
};

describe("site build-time config", () => {
  afterEach(() => {
    process.env = { ...originalEnv };
  });

  test("uses sensible defaults when no author variables are set", () => {
    clearAuthorEnv();
    const { siteConfig, sourceIssueUrl } = loadConfig();

    expect(siteConfig.authorName).toBe("रोहित शिर्के");
    expect(siteConfig.authorUrl).toBe("https://shirkerohit.github.io");
    expect(siteConfig.authorTagline).toBe("मराठीसाठी, मराठीच्या प्रेमातून");
    expect(siteConfig.githubRepoUrl).toBe("https://github.com/shirkerohit/marathi-kosh");
    expect(sourceIssueUrl).toBe("https://github.com/shirkerohit/marathi-kosh/issues/new");
  });

  test("reads React App environment variables at build time", () => {
    clearAuthorEnv();
    process.env.REACT_APP_AUTHOR_NAME = "测试作者";
    process.env.REACT_APP_AUTHOR_URL = "https://example.com/author/";
    process.env.REACT_APP_AUTHOR_TAGLINE = "Test tagline";
    process.env.REACT_APP_GITHUB_REPO_URL = "https://github.com/user/repo/";

    const { siteConfig, sourceIssueUrl } = loadConfig();

    expect(siteConfig.authorName).toBe("测试作者");
    expect(siteConfig.authorUrl).toBe("https://example.com/author/");
    expect(siteConfig.authorTagline).toBe("Test tagline");
    expect(siteConfig.githubRepoUrl).toBe("https://github.com/user/repo");
    expect(sourceIssueUrl).toBe("https://github.com/user/repo/issues/new");
  });

  test("does not append a second issues path when the configured URL already has one", () => {
    clearAuthorEnv();
    process.env.REACT_APP_GITHUB_REPO_URL = "https://github.com/user/repo/issues/new";

    const { sourceIssueUrl } = loadConfig();

    expect(sourceIssueUrl).toBe("https://github.com/user/repo/issues/new");
  });
});
