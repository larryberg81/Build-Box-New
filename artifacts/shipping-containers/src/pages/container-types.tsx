import { Link, useLocation } from "wouter";
import { CONTAINERS } from "@/data/containers";
import { ROUTE_SEO, SITE_URL } from "@/lib/route-seo";
import { useMarket } from "@/contexts/market";
import NotFound from "./not-found";

const filters = {
  "/containers/20-ft": (item: (typeof CONTAINERS)[number]) => item.category === "20 ft",
  "/containers/40-ft-high-cube": (item: (typeof CONTAINERS)[number]) =>
    item.category === "40 ft" && (item.type === "High Cube" || /high cube|\bHC\b/i.test(item.name)),
  "/containers/reefer": (item: (typeof CONTAINERS)[number]) => item.type === "Reefer",
};

export const containerTypeLinks = [
  { path: "/containers/20-ft", label: "20 ft containers" },
  { path: "/containers/40-ft-high-cube", label: "40 ft high-cube containers" },
  { path: "/containers/reefer", label: "Reefer containers" },
] as const;

export default function ContainerTypes() {
  const [location] = useLocation();
  const { formatPriceLabel } = useMarket();
  const path = location.replace(/\/+$/, "");
  const page = containerTypeLinks.find(item => item.path === path);
  if (!page) return <NotFound />;
  const items = CONTAINERS.filter(filters[page.path]);
  const schema = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: items.map((item, index) => ({
    "@type": "ListItem", position: index + 1, item: { "@type": "Product", name: item.name, description: item.desc, image: SITE_URL + item.image },
  })) };
  return (
    <section className="container mx-auto px-4 pt-28 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Link href="/containers" className="text-primary">Browse all containers</Link>
      <h1 className="my-5 text-4xl font-display font-bold md:text-6xl">{page.label}</h1>
      <p className="mb-6 max-w-2xl text-muted-foreground">{ROUTE_SEO[path]?.description} Confirm current stock and delivery pricing before ordering.</p>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map(item => (
          <li key={item.id} className="border border-border bg-card">
            <img src={item.image} alt={item.name} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
            <div className="p-5">
              <h2 className="text-2xl font-display font-bold">{item.name}</h2>
              <p className="my-2">{item.desc}</p>
              <p className="mb-4">{item.condition} · {formatPriceLabel(item.price)}</p>
              <Link href="/quote" className="text-primary font-bold">Request a quote</Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
