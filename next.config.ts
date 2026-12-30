import type { NextConfig } from "next";

// GitHub Pages: a repo named exactly "<owner>.github.io" is served at the
// domain root; any other repo name is served at "/<repo-name>". Detect this
// from the GITHUB_REPOSITORY env var that GitHub Actions sets, so local dev
// uses no basePath and CI builds get the right one automatically.
let basePath = "";
const ghRepo = process.env.GITHUB_REPOSITORY; // "owner/name" in Actions
if (ghRepo) {
  const [owner, name] = ghRepo.split("/");
  if (name.toLowerCase() !== `${owner.toLowerCase()}.github.io`) {
    basePath = `/${name}`;
  }
}

const nextConfig: NextConfig = {
  // Static export for GitHub Pages.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: {
    // For prefixing plain <img>/icon URLs that basePath doesn't rewrite.
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
