import { Link } from "wouter";
import { CheckCircle2, Truck } from "lucide-react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-display font-bold uppercase">{title}</h2>
    <div className="space-y-3 text-sm leading-7 text-muted-foreground">{children}</div>
  </section>
);

export default function ShippingDelivery() {
  return (
    <div className="min-h-screen bg-background pt-16">
      <header className="border-b border-border bg-card py-14">
        <div className="container mx-auto max-w-4xl px-4 md:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Order information</p>
          <h1 className="text-4xl font-display font-bold uppercase tracking-tight md:text-5xl">Shipping & Delivery</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">How delivery estimates, site access, placement, and delivery charges are confirmed for Built Box Containers orders.</p>
        </div>
      </header>
      <article className="container mx-auto max-w-4xl space-y-10 px-4 py-12 md:px-8">
        <div className="flex items-start gap-4 border border-primary/30 bg-primary/5 p-6">
          <Truck className="mt-1 h-7 w-7 shrink-0 text-primary" />
          <div>
            <h2 className="font-display font-bold uppercase">Delivery is quoted for your address</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Delivery is not included in the online container subtotal unless a written quote specifically says otherwise. We confirm the delivery charge and estimated schedule after reviewing your ZIP or postal code and full delivery address.</p>
          </div>
        </div>
        <Section title="Requesting a delivery quote">
          <p>To help us check delivery, provide the delivery ZIP or postal code, complete street address, contact number, preferred delivery timing, and any relevant access restrictions. We will review the dispatch location, route, equipment requirements, and placement conditions before confirming the delivery charge and estimated timing in writing.</p>
          <p>Any schedule provided before this review is an estimate only. Weather, road restrictions, carrier availability, inventory status, and site conditions may affect timing.</p>
        </Section>
        <Section title="Site preparation and access">
          <p>Before delivery, the customer should ensure the placement area is level, stable, and suitable for the container's size and weight. The route to the placement area must be clear and accessible for the delivery vehicle.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Check the approach, driveway, gate, turning area, and placement zone for adequate width and turning space.</li>
            <li>Check overhead clearance for trees, wires, rooflines, and other obstructions.</li>
            <li>Remove vehicles, materials, and other obstacles from the delivery route and placement area.</li>
            <li>Confirm that the ground can support the delivery vehicle and loaded container without unsafe sinking or instability.</li>
            <li>Check local zoning, permit, property-access, and placement requirements before scheduling.</li>
          </ul>
          <p>Tell us about slopes, soft ground, narrow access, overhead obstructions, restricted roads, or unusual placement requirements before accepting the delivery quote.</p>
        </Section>
        <Section title="Delivery and placement">
          <p>Unless the written quote expressly includes additional services, delivery is placement-only. Site clearing, grading, foundations, permits, utility connections, crane services, and moving or repositioning a container after placement are not included.</p>
          <p>The driver makes the final safety determination about whether the vehicle can access the site and complete placement. If the site is not safely accessible or differs materially from the information supplied, delivery may need to be postponed or rescheduled. Any resulting additional charges will be handled under the written order terms.</p>
        </Section>
        <Section title="At delivery">
          <p>Please have an authorized person present to direct placement and inspect the container. Before the driver leaves, check the delivered unit and note visible damage, missing items, or a material mismatch against the written order on the delivery paperwork where possible. Contact us promptly with photographs and order details if you identify an issue.</p>
        </Section>
        <Section title="Delivery charges and changes">
          <p>Delivery charges depend on the delivery address, dispatch location, route, equipment, access, and placement requirements. The final charge will be shown in the written quote or order. A change of address, access conditions, placement location, or delivery date may require a revised quote or schedule.</p>
        </Section>
        <Section title="Questions or delivery changes">
          <p>Contact us before the scheduled delivery if your site conditions or delivery instructions change.</p>
          <p><a className="text-primary hover:underline" href="tel:8882664512">888-266-4512</a> · <a className="text-primary hover:underline" href="mailto:info@builtboxcontainer.com">info@builtboxcontainer.com</a></p>
        </Section>
        <div className="flex flex-wrap gap-3 border-t border-border pt-6">
          <Link href="/quote" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><CheckCircle2 className="h-4 w-4" /> Request a delivery quote</Link>
          <Link href="/terms-and-conditions" className="text-sm font-semibold text-primary hover:underline">Read Terms & Conditions</Link>
        </div>
        <p className="text-xs text-muted-foreground">This policy provides general delivery information. The written quote and sales agreement control the specific services, charges, and timing for an order.</p>
      </article>
    </div>
  );
}
