import { Link } from "wouter";
import { Box } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Box className="h-6 w-6 text-primary" />
              <span className="font-display text-xl font-bold tracking-tight uppercase">Built Box Containers</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Container sales, rentals, and custom modifications. Contact us to confirm current stock, pricing, and delivery options.
            </p>
          </div>
          <div>
            <h3 className="font-display font-semibold mb-4 uppercase tracking-wider text-sm">Products</h3>
            <ul className="flex flex-col gap-2">
              <li><Link href="/containers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Storage Containers</Link></li>
              <li><Link href="/containers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Modified Containers</Link></li>
              <li><Link href="/gensets" className="text-sm text-muted-foreground hover:text-primary transition-colors">Undermount Gensets</Link></li>
              <li><Link href="/containers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pop-up Retail</Link></li>
              <li><Link href="/containers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Modular Buildings</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold mb-4 uppercase tracking-wider text-sm">Company</h3>
            <ul className="flex flex-col gap-2">
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact & Quote Support</Link></li>
              <li><Link href="/availability" className="text-sm text-muted-foreground hover:text-primary transition-colors">Check Availability</Link></li>
              <li><Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/shipping-delivery" className="text-sm text-muted-foreground hover:text-primary transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="/refund-cancellation" className="text-sm text-muted-foreground hover:text-primary transition-colors">Refund & Cancellation</Link></li>
            </ul>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p><a className="hover:text-primary" href="tel:8882664512">888-266-4512</a></p>
              <p><a className="hover:text-primary" href="mailto:info@builtboxcontainer.com">info@builtboxcontainer.com</a></p>
              <p>2820 W 500 S<br />Salt Lake City, UT 84104</p>
              <p className="text-xs">Mon–Fri: 9 AM–5 PM<br />Sat: 9 AM–12 PM</p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-6 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Built Box Containers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
