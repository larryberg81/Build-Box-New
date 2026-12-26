import { useQuery } from "@tanstack/react-query";
import { reviewsRequest, type PublicReview } from "@/lib/customer-reviews";
import { Link } from "wouter";
import { ArrowRight, Box, Shield, Zap, Wrench, BatteryCharging } from "lucide-react";
import { CONTAINERS } from "@/data/containers";
import { useMarket } from "@/contexts/market";

export const HOME_FLEET_CATEGORIES = [
  { label: "Standard Containers", productId: "20-new" },
  { label: "Modified Containers", productId: "40-hc-side" },
  { label: "Reefer Containers", productId: "reefer-20-new" },
  { label: "Capsule Containers", productId: "capsule-container" },
].map(({ label, productId }) => ({
  label,
  productId,
  product: CONTAINERS.find((container) => container.id === productId)!,
}));

export default function Home() {
  const { formatPriceLabel } = useMarket();
  const reviews = useQuery({
    queryKey: ["public-customer-reviews"],
    queryFn: ({ signal }) => reviewsRequest<PublicReview[]>("/api/customer-reviews", { signal }),
    retry: false,
    staleTime: 60_000,
  });
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Built Box Containers" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-8 text-center max-w-4xl mt-16">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter text-foreground uppercase mb-6 leading-none">
            Shipping Containers<br />
            Built to <span className="text-primary">Last.</span><br />
            Built for <span className="text-primary">You.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-medium">
            Industrial grit meets modern utility. We sell, rent, and modify shipping containers for storage, construction, and modular builds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/containers" className="inline-flex h-12 items-center justify-center bg-primary px-8 text-base font-bold text-primary-foreground hover:bg-primary/90 transition-all uppercase tracking-wider">
              Browse Containers
            </Link>
            <Link href="/quote" className="inline-flex h-12 items-center justify-center border-2 border-border bg-background/50 backdrop-blur-sm px-8 text-base font-bold text-foreground hover:bg-secondary transition-all uppercase tracking-wider">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight mb-4">The Built Box Advantage</h2>
            <p className="text-muted-foreground text-lg">We don't just sell steel boxes. We provide structurally sound, highly versatile solutions for serious projects.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-border bg-card hover:border-primary/50 transition-colors">
              <Shield className="h-10 w-10 text-primary mb-6" />
              <h3 className="text-xl font-display font-bold uppercase mb-3">Durable Steel Construction</h3>
              <p className="text-muted-foreground">Shipping containers are designed for demanding transport and storage applications. Condition, weather-tightness, and suitability vary by unit; ask us to confirm.</p>
            </div>
            <div className="p-8 border border-border bg-card hover:border-primary/50 transition-colors">
              <Wrench className="h-10 w-10 text-primary mb-6" />
              <h3 className="text-xl font-display font-bold uppercase mb-3">Modification Options</h3>
              <p className="text-muted-foreground">Ask about doors, windows, HVAC, electrical packages, insulation, and other available modifications. Scope and pricing are confirmed per project.</p>
            </div>
            <div className="p-8 border border-border bg-card hover:border-primary/50 transition-colors">
              <Zap className="h-10 w-10 text-primary mb-6" />
              <h3 className="text-xl font-display font-bold uppercase mb-3">Delivery Planning</h3>
              <p className="text-muted-foreground">Delivery is arranged around your ZIP or postal code, site access, ground conditions, and equipment requirements. Final timing and placement are confirmed in your quote.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight mb-4">Our Fleet</h2>
              <p className="text-muted-foreground text-lg">From raw storage to fully finished modular spaces.</p>
            </div>
            <Link href="/containers" className="inline-flex items-center text-primary font-bold uppercase tracking-wider hover:text-primary/80 transition-colors">
              Browse More Containers <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_FLEET_CATEGORIES.map(({ label, product: item }) => (
              <Link
                key={item.id}
                href="/containers"
                className="group cursor-pointer border border-border bg-background overflow-hidden relative flex flex-col"
                data-testid={`home-container-${item.id}`}
              >
                <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors" />
                  {item.badge && (
                    <span className="absolute top-3 right-3 bg-background/90 border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">{label}</p>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h3 className="text-lg font-display font-bold uppercase">{item.name}</h3>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary whitespace-nowrap">{formatPriceLabel(item.price)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">{item.desc}</p>
                  <div className="mt-auto pt-5 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                    <span className="text-muted-foreground">{item.size} · {item.type}</span>
                    <span className="text-primary inline-flex items-center">Browse <ArrowRight className="ml-1 h-3.5 w-3.5" /></span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/containers" className="inline-flex h-12 items-center justify-center gap-2 border-2 border-primary px-8 text-sm font-bold uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              Browse More Containers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gensets banner */}
      <section className="py-20 bg-background border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">Power Solutions</p>
              <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight mb-4">
                Undermount Gensets
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Explore diesel and hybrid generator set options for reefer containers. Availability, compatibility, and fitment are confirmed for each order.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {["Thermo King", "Carrier Transicold", "Genmark", "ReeGen"].map(b => (
                  <span key={b} className="text-xs font-bold uppercase tracking-wider bg-card border border-border px-3 py-1.5 text-muted-foreground">
                    {b}
                  </span>
                ))}
              </div>
              <Link href="/gensets" className="inline-flex h-12 items-center gap-2 bg-primary px-8 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all uppercase tracking-wider">
                Browse Gensets <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "11 Models", sub: "Across 4 brands" },
                { label: "4.6 – 12 kW", sub: "Power range" },
                { label: "Diesel + Hybrid", sub: "Fuel options" },
                { label: "Buy or Rent", sub: "Flexible terms" },
              ].map(({ label, sub }) => (
                <div key={label} className="border border-border bg-card p-6 flex flex-col gap-1">
                  <BatteryCharging className="h-6 w-6 text-primary mb-2" />
                  <p className="font-display font-bold text-xl uppercase">{label}</p>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Customer reviews */}
      <section id="customer-reviews" aria-labelledby="customer-reviews-heading" className="border-y border-border bg-card py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <h2 id="customer-reviews-heading" className="mb-4 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Customer Reviews
          </h2>

          {reviews.data && reviews.data.length > 0 ? (
            <ul className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.data.map(({ id, quote, attribution }) => (
                <li key={id} className="min-w-0 border border-border bg-background p-6 break-words">
                  <figure>
                    <blockquote className="leading-relaxed text-foreground">
                      <p>“{quote}”</p>
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-bold text-muted-foreground">
                      {attribution}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : reviews.isError ? (
            <p className="mb-6 text-muted-foreground">Customer reviews are temporarily unavailable.</p>
          ) : reviews.isPending ? (
            <p role="status" className="mb-6 text-muted-foreground">Loading reviews…</p>
          ) : (
            <p className="mb-6 text-muted-foreground">No customer reviews are published yet.</p>
          )}

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-muted-foreground">
              Bought, rented, or modified a container with us? Tell us how it went.
            </p>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-primary px-6 py-2 text-sm font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              Share Your Feedback <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-6">Ready to Build?</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
            Tell us about your project. Our container experts will help you find the right box and the right modifications.
          </p>
          <Link href="/quote" className="inline-flex h-14 items-center justify-center bg-background px-10 text-lg font-bold text-primary hover:bg-background/90 transition-all uppercase tracking-wider shadow-xl">
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
