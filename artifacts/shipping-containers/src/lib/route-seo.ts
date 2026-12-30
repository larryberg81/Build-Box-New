export const SITE_URL = "https://www.builtboxcontainer.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/hero.png`;

export const ROUTE_SEO: Record<string, { title: string; description: string; robots?: string }> = {
  "/": { title: "Shipping Containers for Sale & Rent | Built Box", description: "Shop 10ft, 20ft, 30ft and 40ft shipping containers for sale or rent. Compare used, one-trip, high-cube and modified options from Built Box Containers." },
  "/ca": { title: "Shipping Containers for Canada | CAD Quotes | Built Box", description: "Request a CAD shipping container quote. Provide a Canadian postal code so Built Box can confirm pricing, stock and delivery feasibility." },
  "/containers": { title: "New & Used Shipping Containers | Prices & Sizes | Built Box", description: "Compare 10ft, 20ft, 30ft and 40ft shipping containers for sale or rent. Browse used, one-trip, high-cube, heated, side-door and modified options." },
  "/containers/20-ft": { title: "20 ft Shipping Containers | Built Box", description: "Browse 20 ft standard, high cube, modified and refrigerated container options." },
  "/containers/40-ft-high-cube": { title: "40 ft High-Cube Shipping Containers | Built Box", description: "Compare 40 ft high-cube containers if your equipment or conversion needs extra interior height." },
  "/containers/reefer": { title: "Refrigerated Shipping Containers & Reefers | Built Box", description: "Explore refrigerated shipping containers and ask about temperature, electrical power and delivery requirements." },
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

export const GUIDE_SEO: Record<string, { title: string; description: string }> = {
  "choose-shipping-container-size": { title: "How to Choose a Shipping Container Size: 10ft to 40ft | Built Box", description: "Compare 10ft, 20ft, 30ft and 40ft shipping containers. Choose a size based on storage needs, site access, doors and delivery constraints." },
  "used-vs-one-trip-shipping-containers": { title: "Used vs. One-Trip Shipping Containers: Buying Guide | Built Box", description: "Compare used and one-trip shipping containers, understand condition differences and learn what to inspect before you buy." },
  "shipping-container-delivery-site-preparation": { title: "Shipping Container Delivery & Site Preparation Checklist | Built Box", description: "Prepare for shipping container delivery with a checklist for access routes, ground conditions, overhead clearance and placement." },
  "reefer-container-power-requirements": { title: "Reefer Container Power Requirements: What to Check | Built Box", description: "Learn how to verify voltage, phase, frequency, electrical capacity and backup power for a refrigerated shipping container." },
  "shipping-container-modification-planning": { title: "Shipping Container Modifications: Planning Guide | Built Box", description: "Plan roll-up doors, windows, insulation, HVAC and electrical modifications with structural, utility and approval requirements in mind." },
  "underslung-vs-clip-on-reefer-gensets": { title: "Underslung vs. Clip-On Reefer Gensets: Comparison Guide | Built Box", description: "Compare reefer genset mounting styles, compatibility, output, portability, fuel capacity and maintenance requirements." },
};

export function getRouteSeo(location: string) {
  const path = (location.split("?")[0] ?? "/").replace(/\/+$/, "") || "/";
  const slug = path.startsWith("/guides/") ? path.slice("/guides/".length) : "";
  const privateRoute = /^\/(admin|sign-in|sign-up)(?:\/|$)/.test(path);
  const seo = (Object.hasOwn(GUIDE_SEO, slug) ? GUIDE_SEO[slug] : undefined)
    ?? (Object.hasOwn(ROUTE_SEO, path) ? ROUTE_SEO[path] : undefined)
    ?? {
      title: "Built Box Containers | Shipping Container Solutions",
      description: "Explore shipping container sales, rentals, modifications, refrigerated containers and genset options from Built Box Containers.",
      robots: privateRoute ? "noindex, nofollow" : "noindex, follow",
    };
  return { ...seo, robots: "robots" in seo ? seo.robots ?? "index, follow" : "index, follow", canonicalUrl: SITE_URL + path };
}
