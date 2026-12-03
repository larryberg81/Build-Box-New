import { useEffect } from "react";
import { useLocation } from "wouter";

const SITE_URL = "https://www.builtboxcontainer.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/hero.png`;

const ROUTE_SEO: Record<string, { title: string; description: string; robots?: string }> = {
  "/": { title: "Shipping Containers for Sale & Rent | Built Box", description: "Shop 10ft, 20ft, 30ft and 40ft shipping containers for sale or rent. Compare used, one-trip, high-cube and modified options from Built Box Containers." },
  "/containers": { title: "Shipping Containers for Sale: 10ft, 20ft, 30ft & 40ft | Built Box", description: "Compare 10ft, 20ft, 30ft and 40ft shipping containers for sale or rent. Browse used, one-trip, high-cube, heated, side-door and modified options." },
  "/gensets": { title: "Reefer Container Gensets for Sale | Underslung Power | Built Box", description: "Compare underslung reefer container gensets by brand, model, output, engine, fuel capacity and compatibility. Request current pricing and availability." },
  "/projects": { title: "Shipping Container Modifications & Project Ideas | Built Box", description: "Explore shipping container modification ideas for storage, jobsite offices, retail, workshops and refrigerated applications. Discuss your project requirements." },
  "/availability": { title: "Shipping Container Availability & Delivery Quotes | Built Box", description: "Request current shipping container stock confirmation and an address-specific delivery estimate. Share your ZIP or postal code and site access details." },
  "/resources": { title: "Shipping Container Buying Guides & Resources | Built Box", description: "Read practical guides to container sizes, used versus one-trip units, delivery preparation, reefer power, gensets and container modifications." },
  "/contact": { title: "Contact Built Box Containers | Sales, Rentals & Quotes", description: "Contact Built Box Containers about shipping container sales, rentals, reefer gensets, modifications, availability and delivery quotes." },
  "/privacy-policy": { title: "Privacy Policy | Built Box Containers", description: "Learn how Built Box Containers handles information submitted through its website, contact forms and quote requests." },
  "/terms-and-conditions": { title: "Terms & Conditions | Built Box Containers", description: "Review the terms that apply to use of the Built Box Containers website, product information, quotes and orders." },
  "/shipping-delivery": { title: "Shipping & Delivery Policy | Built Box Containers", description: "Learn how Built Box confirms container delivery costs, scheduling, site access requirements and placement details." },
  "/refund-cancellation": { title: "Refund & Cancellation Policy | Built Box Containers", description: "Find out how to contact Built Box about an order cancellation, return or refund and where order-specific terms are provided." },
  "/quote": { title: "Shipping Container Quote Request | Built Box", description: "Configure a shipping container purchase or rental and submit your details to request a formal quote.", robots: "noindex, follow" },
};

const GUIDE_SEO: Record<string, { title: string; description: string }> = {
  "choose-shipping-container-size": { title: "How to Choose a Shipping Container Size: 10ft to 40ft | Built Box", description: "Compare 10ft, 20ft, 30ft and 40ft shipping containers. Choose a size based on storage needs, site access, doors and delivery constraints." },
  "used-vs-one-trip-shipping-containers": { title: "Used vs. One-Trip Shipping Containers: Buying Guide | Built Box", description: "Compare used and one-trip shipping containers, understand condition differences and learn what to inspect before you buy." },
  "shipping-container-delivery-site-preparation": { title: "Shipping Container Delivery & Site Preparation Checklist | Built Box", description: "Prepare for shipping container delivery with a checklist for access routes, ground conditions, overhead clearance and placement." },
  "reefer-container-power-requirements": { title: "Reefer Container Power Requirements: What to Check | Built Box", description: "Learn how to verify voltage, phase, frequency, electrical capacity and backup power for a refrigerated shipping container." },
  "shipping-container-modification-planning": { title: "Shipping Container Modifications: Planning Guide | Built Box", description: "Plan roll-up doors, windows, insulation, HVAC and electrical modifications with structural, utility and approval requirements in mind." },
  "underslung-vs-clip-on-reefer-gensets": { title: "Underslung vs. Clip-On Reefer Gensets: Comparison Guide | Built Box", description: "Compare reefer genset mounting styles, compatibility, output, portability, fuel capacity and maintenance requirements." },
};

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
    const path = location === "/" ? "/" : location.split("?")[0].replace(/\/+$/, "");
    const slug = path.startsWith("/guides/") ? path.slice("/guides/".length) : "";
    const guideSeo = GUIDE_SEO[slug];
    const isPrivateRoute = /^\/(admin|sign-in|sign-up)(?:\/|$)/.test(path);
    const seo = guideSeo ?? ROUTE_SEO[path] ?? {
      title: "Built Box Containers | Shipping Container Solutions",
      description: "Explore shipping container sales, rentals, modifications, refrigerated containers and genset options from Built Box Containers.",
      robots: isPrivateRoute ? "noindex, nofollow" : "noindex, follow",
    };
    const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;
    document.title = seo.title;
    setMeta('meta[name="description"]', "name", seo.description);
    setMeta('meta[name="robots"]', "name", (seo as { robots?: string }).robots ?? (isPrivateRoute ? "noindex, nofollow" : "index, follow"));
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
