import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { GUIDE_SEO, ROUTE_SEO, getRouteSeo } from "../src/lib/route-seo";

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function writeRouteSeoPages(outDir: string) {
  const input = readFileSync(join(outDir, "index.html"), "utf8");
  const folder = join(outDir, "seo-pages");
  mkdirSync(folder, { recursive: true });
  const routes = [
    ...Object.keys(ROUTE_SEO).map(path => [path.slice(1).replaceAll("/", "-") || "home", path]),
    ...Object.keys(GUIDE_SEO).map(slug => ["guide-" + slug, "/guides/" + slug]),
    ["private", "/admin"],
    ["fallback", "/not-found"],
  ];
  for (const [file, route] of routes) {
    if (!file || !route) throw new Error("Invalid SEO route");
    const {title, description, robots, canonicalUrl} = getRouteSeo(route);
    const fallback = file === "private" || file === "fallback";
    const alternates = route === "/" || route === "/ca" ? '<link rel="alternate" hreflang="en-US" href="https://www.builtboxcontainer.com/" /><link rel="alternate" hreflang="en-CA" href="https://www.builtboxcontainer.com/ca" /><link rel="alternate" hreflang="x-default" href="https://www.builtboxcontainer.com/" />' : "";
    const html = input.replace("</head>", () => alternates + "</head>").replace(/<title>.*?<\/title>/, () => '<title>' + escapeHtml(title) + '</title>')
      .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, prefix) => prefix + escapeHtml(description))
      .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, prefix) => prefix + escapeHtml(title))
      .replace(/(<meta name="robots" content=")[^"]*/g, (_, prefix) => prefix + robots)
      .replace(/<link rel="canonical"[^>]*>/, () => fallback ? "" : '<link rel="canonical" href="' + canonicalUrl + '" />')
      .replace(/<meta property="og:url"[^>]*>/, () => fallback ? "" : '<meta property="og:url" content="' + canonicalUrl + '" />');
    if (!html.includes('content="' + robots + '"') || (!fallback && !html.includes('href="' + canonicalUrl + '"'))) throw new Error("SEO shell metadata missing: " + route);
    writeFileSync(file === "home" ? join(outDir, "index.html") : join(folder, file + ".html"), html);
  }
}
