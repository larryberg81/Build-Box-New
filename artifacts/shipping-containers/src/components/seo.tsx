import { useEffect } from "react";
import { useLocation } from "wouter";

const SITE_URL = "https://www.builtboxcontainer.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/hero.png`;

const ROUTE_SEO: Record<string, { title: string; description: string; robots?: string }> = {
  "/": {
    title: "Shipping Containers for Sale & Rent in the US | Built Box",
    description: "Shop 10ft, 20ft and 40ft shipping containers for sale or rent. Explore used, one-trip, high-cube, reefer and modified units from Built Box Containers.",
  },
  "/containers": {
    title: "Shipping Containers for Sale & Rent | Built Box",
    description: "Compare 10ft, 20ft, 30ft and 40ft shipping containers, including used, one-trip, high-cube, reefer and modified options. Request a delivery quote.",
  },
  "/gensets": {
    title: "Reefer Container Gensets for Sale | Built Box",
    description: "Explore underslung and clip-on reefer container gensets for refrigerated shipping containers. Ask Built Box about available models and pricing.",
  },
  "/projects": {
    title: "Shipping Container Modifications & Projects | Built Box",
    description: "Explore modified shipping container ideas for storage, construction, retail, workspace and modular applications. Discuss your project with Built Box.",
  },
  "/availability": {
    title: "Shipping Container Availability & Delivery Quotes | Built Box",
    description: "Check current shipping container availability and request a delivery estimate based on your ZIP or postal code, address and site access.",
  },
  "/resources": {
    title: "Shipping Container Buying Guides & Resources | Built Box",
    description: "Practical information about buying, renting, choosing, maintaining and modifying shipping containers, refrigerated containers and gensets.",
  },
  "/contact": {
    title: "Contact Built Box Containers | Sales & Rentals",
    description: "Contact Built Box Containers about shipping container sales, rentals, reefer equipment, modifications, current availability and delivery quotes.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Built Box Containers",
    description: "Learn how Built Box Containers handles information submitted through its website, contact forms and quote requests.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Built Box Containers",
    description: "Review the terms that apply to use of the Built Box Containers website, product information, quotes and orders.",
  },
  "/shipping-delivery": {
    title: "Shipping & Delivery Policy | Built Box Containers",
    description: "Learn how Built Box confirms container delivery costs, scheduling, site access requirements and placement details.",
  },
  "/refund-cancellation": {
    title: "Refund & Cancellation Policy | Built Box Containers",
    description: "Find out how to contact Built Box about an order cancellation, return or refund and where order-specific terms are provided.",
  },
  "/quote": {
    title: "Shipping Container Quote Request | Built Box",
    description: "Configure a shipping container purchase or rental and submit your details to request a formal quote from Built Box Containers.",
    robots: "noindex, follow",
  },
};

function setMeta(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const [key, name] = attribute === "property"
      ? ["property", selector.match(/property="(.+?)"/)?.[1]]
      : ["name", selector.match(/name="(.+?)"/)?.[1]];
    if (name) element.setAttribute(key, name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
}

export function Seo() {
  const [location] = useLocation();

  useEffect(() => {
    const path = location === "/" ? "/" : location.replace(/\/+$/, "");
    const isPrivateRoute = /^\/(admin|sign-in|sign-up)(?:\/|$)/.test(path);
    const seo = ROUTE_SEO[path] ?? {
      title: "Built Box Containers | Shipping Container Solutions",
      description: "Explore shipping container sales, rentals, modifications, refrigerated containers and genset options from Built Box Containers.",
      robots: isPrivateRoute ? "noindex, nofollow" : "noindex, follow",
    };
    const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;

    document.title = seo.title;
    setMeta('meta[name="description"]', "name", seo.description);
    setMeta('meta[name="robots"]', "name", seo.robots ?? "index, follow");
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
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [location]);

  return null;
}
