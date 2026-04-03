import "dotenv/config";
import { SitemapStream, streamToPromise } from "sitemap";
import { writeFileSync } from "fs";
import path from "path";

import routesConfig from "../app/routes";

const BASE_URL = process.env.VITE_BASE_URL || "http://localhost:5173";

// -------- Helper: Extract paths from RouteConfig --------
const extractPaths = (config: any[]) => {
  const paths: string[] = [];

  config.forEach((route) => {
    if (route.index) {
      paths.push("/");
    } else if (route.path) {
      paths.push(`/${route.path}`);
    }
  });

  return paths;
};

// -------- Helper: Priority logic --------
const getPriority = (url: string) => {
  if (url === "/") return 1.0;

  const depth = url.split("/").length - 1;
  if (depth === 1) return 0.9; // /about /contact /donate etc.
  return 0.8; // Nested pages
};

// -------- Generate sitemap.xml --------
async function generateSitemap() {
  const hostname = BASE_URL;
  const sitemap = new SitemapStream({ hostname });

  let paths = extractPaths(routesConfig);

  // OPTIONAL: Remove redirect-only pages
  paths = paths.filter((url) => url !== "/get-involved");

  // Sort alphabetically for clean output
  paths.sort();

  // Add entries
  const today = new Date().toISOString().split("T")[0];

  for (const url of paths) {
    sitemap.write({
      url,
      lastmod: today,
      changefreq: "weekly",
      priority: getPriority(url),
    });
  }

  sitemap.end();

  const xml = await streamToPromise(sitemap);

  const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml");
  writeFileSync(sitemapPath, xml.toString());

  console.log(
    "✔ sitemap.xml generated at public/sitemap.xml with base url " + BASE_URL
  );
}

generateSitemap();
