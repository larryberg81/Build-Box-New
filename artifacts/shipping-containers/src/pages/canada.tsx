import { Link } from "wouter";
import { useMarket } from "@/contexts/market";
export default function Canada() {
  const { setMarket } = useMarket();
  return <section className="container mx-auto px-4 pt-28 pb-16">
    <h1 className="mb-5 text-4xl font-display font-bold md:text-6xl">Shipping Container Quotes for Canada</h1>
    <p className="mb-4 max-w-2xl">Browse shipping container options and request an estimate in Canadian dollars. Share your city, province or territory, and postal code so we can review your delivery location.</p>
    <p className="mb-6 max-w-2xl">CAD amounts are estimates. We confirm availability, delivery feasibility, fees, and final pricing for your address on the formal quote.</p>
    <Link href="/quote" onClick={() => setMarket("CA")} className="mr-5 inline-block bg-primary px-5 py-3 font-bold text-primary-foreground">Start a CAD quote</Link>
    <Link href="/containers" onClick={() => setMarket("CA")} className="text-primary underline">Browse containers in CAD</Link>
  </section>;
}
