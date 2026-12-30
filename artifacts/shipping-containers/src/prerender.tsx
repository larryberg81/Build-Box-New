import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderToString } from "react-dom/server";
import App from "./App";
import { ROUTE_SEO, GUIDE_SEO } from "./lib/route-seo";

const dist = process.argv[2] ?? "dist";
const pages = [
  ...Object.keys(ROUTE_SEO).filter(path => path !== "/quote")
    .map(path => [path, path === "/" ? "index.html" : "seo-pages/" + path.slice(1).replaceAll("/", "-") + ".html"]),
  ...Object.keys(GUIDE_SEO).map(slug => ["/guides/" + slug, "seo-pages/guide-" + slug + ".html"]),
  ["/not-found", "seo-pages/fallback.html"],
];
for (const [route, file] of pages) {
  if (!route || !file) throw new Error("Invalid prerender route");
  const target = join(dist, file);
  const html = readFileSync(target, "utf8");
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error("Root container not found: " + route);
  const body = renderToString(<App ssrPath={route} />);
  if (!body.includes("<h1")) throw new Error("No rendered page heading: " + route);
  const output = html.replace(root, () => '<div id="root">' + body + '</div>');
  writeFileSync(target, output);
  if (route === "/not-found") writeFileSync(join(dist, "404.html"), output);
}
