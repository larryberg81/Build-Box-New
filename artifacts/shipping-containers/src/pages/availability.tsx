import { ArrowRight, ClipboardCheck, MapPin, PackageCheck } from "lucide-react";
import { Link } from "wouter";

export default function Availability() {
  return (
    <div className="bg-background min-h-screen pt-16">
      <section className="border-b border-border bg-card py-16">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">Stock & Delivery</p>
          <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-4">
            Check Container Availability
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Our admin team maintains the inventory records using actual stock information. Availability can change, so the latest quantity, depot location, and delivery timing are confirmed before an order is finalized.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 max-w-5xl py-12">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="border border-border bg-card p-6">
            <PackageCheck className="h-7 w-7 text-primary mb-4" />
            <h2 className="font-display font-bold uppercase mb-2">Stock confirmation</h2>
            <p className="text-sm text-muted-foreground">Inventory is entered and maintained by our admin team. We verify the selected size, condition, and quantity against the current inventory record before issuing a formal quote.</p>
          </div>
          <div className="border border-border bg-card p-6">
            <MapPin className="h-7 w-7 text-primary mb-4" />
            <h2 className="font-display font-bold uppercase mb-2">Depot & delivery</h2>
            <p className="text-sm text-muted-foreground">The dispatch location, delivery charge, and estimated schedule are checked against your delivery ZIP or postal code and full address.</p>
          </div>
          <div className="border border-border bg-card p-6">
            <ClipboardCheck className="h-7 w-7 text-primary mb-4" />
            <h2 className="font-display font-bold uppercase mb-2">Formal quote</h2>
            <p className="text-sm text-muted-foreground">Your quote will identify the selected container, any requested options, and the confirmed delivery terms.</p>
          </div>
        </div>

        <div className="mt-8 border border-primary/30 bg-primary/5 p-6 md:p-8">
          <h2 className="text-2xl font-display font-bold uppercase mb-2">Request current availability</h2>
          <p className="text-sm text-muted-foreground max-w-2xl mb-6">
            Choose your container and enter your delivery location. Our team will check the admin-maintained inventory record and prepare an address-specific quote.
          </p>
          <Link href="/quote" className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors">
            Start a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
