import { Link } from "wouter";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

const GUIDES = [
  { slug: "choose-shipping-container-size", category: "Buying Advice", title: "How to Choose the Right Shipping Container Size", excerpt: "Compare 10ft, 20ft, 30ft and 40ft units, plus High Cube options, using your storage needs and site access.", time: "6 min read" },
  { slug: "used-vs-one-trip-shipping-containers", category: "Buying Advice", title: "Used vs. One-Trip Shipping Containers", excerpt: "Understand condition differences and what to inspect before choosing a used or one-trip container.", time: "6 min read" },
  { slug: "shipping-container-delivery-site-preparation", category: "Delivery", title: "Shipping Container Delivery: Site Preparation Checklist", excerpt: "Prepare the access route, ground, overhead clearance and final placement area before delivery.", time: "5 min read" },
  { slug: "reefer-container-power-requirements", category: "Refrigerated Containers", title: "Reefer Container Power Requirements", excerpt: "Check voltage, phase, frequency, electrical capacity, airflow and backup power before ordering.", time: "6 min read" },
  { slug: "shipping-container-modification-planning", category: "Modifications", title: "Shipping Container Modifications: Plan Before You Cut", excerpt: "Plan doors, windows, insulation, HVAC, electrical systems and structural changes before fabrication.", time: "6 min read" },
  { slug: "underslung-vs-clip-on-reefer-gensets", category: "Gensets", title: "Underslung vs. Clip-On Reefer Gensets", excerpt: "Compare mounting, compatibility, portability, output, service access and operating needs.", time: "5 min read" },
];

export default function Resources() {
  return (
    <main className="min-h-screen bg-background pt-16">
      <header className="border-b border-border bg-card py-16">
        <div className="container mx-auto max-w-6xl px-4 md:px-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">Knowledge Base</p>
          <h1 className="mb-4 text-4xl font-display font-bold uppercase tracking-tight md:text-6xl">Shipping Container Guides &amp; Resources</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">Straightforward buying and planning guides to help compare container types, prepare delivery sites and understand refrigerated equipment.</p>
        </div>
      </header>
      <section className="container mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="mb-8 flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-display font-bold uppercase">Browse the Guides</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map(guide => (
            <article key={guide.slug} className="flex flex-col border border-border bg-card p-6 transition-colors hover:border-primary/60">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">{guide.category}</p>
              <h3 className="mb-3 text-xl font-display font-bold uppercase leading-tight">{guide.title}</h3>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{guide.excerpt}</p>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="flex items-center gap-2 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{guide.time}</span>
                <Link href={`/guides/${guide.slug}`} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary hover:underline">Read guide <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-border bg-card py-12">
        <div className="container mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="mb-3 text-2xl font-display font-bold uppercase">Need help choosing a container?</h2>
          <p className="mb-6 max-w-2xl text-muted-foreground">Browse current container options or share your requirements to request an address-specific quote.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/containers" className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold uppercase text-primary-foreground">Browse containers <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/availability" className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-bold uppercase">Check availability</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
