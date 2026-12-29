import { useEffect } from "react";
import { useLocation } from "wouter";

import { SITE_URL, getRouteSeo } from "../lib/route-seo";
const DEFAULT_IMAGE = `${SITE_URL}/images/hero.png`;

function setMeta(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const key = attribute === "property" ? "property" : "name";
    const name = selector.match(new RegExp(key + '="(.+?)"'))?.[1];
    if (name) element.setAttribute(key, name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
}

export function Seo() {
  const [location] = useLocation();
  useEffect(() => {
    const seo = getRouteSeo(location);
    const { canonicalUrl } = seo;
    document.title = seo.title;
    setMeta('meta[name="description"]', "name", seo.description);
    setMeta('meta[name="robots"]', "name", seo.robots);
    setMeta('meta[property="og:title"]', "property", seo.title);
    setMeta('meta[property="og:description"]', "property", seo.description);
    setMeta('meta[property="og:url"]', "property", canonicalUrl);
    setMeta('meta[property="og:image"]', "property", DEFAULT_IMAGE);
    setMeta('meta[property="og:type"]', "property", "website");
    setMeta('meta[name="twitter:card"]', "name", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", seo.title);
    setMeta('meta[name="twitter:description"]', "name", seo.description);
    setMeta('meta[name="twitter:image"]', "name", DEFAULT_IMAGE);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;
  }, [location]);
  return null;
}
