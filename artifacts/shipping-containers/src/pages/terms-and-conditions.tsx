import { Link } from "wouter";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-display font-bold uppercase">{title}</h2>
    <div className="space-y-3 text-sm leading-7 text-muted-foreground">{children}</div>
  </section>
);

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-background pt-16">
      <header className="border-b border-border bg-card py-14">
        <div className="container mx-auto max-w-4xl px-4 md:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Legal information</p>
          <h1 className="text-4xl font-display font-bold uppercase tracking-tight md:text-5xl">Terms & Conditions</h1>
          <p className="mt-4 text-sm text-muted-foreground">Effective date: December 3, 2026</p>
          <p className="mt-4 max-w-2xl text-muted-foreground">These terms apply to your use of the Built Box Containers website and requests for information, pricing, availability, or delivery.</p>
        </div>
      </header>
      <article className="container mx-auto max-w-4xl space-y-10 px-4 py-12 md:px-8">
        <Section title="Website information and quote requests">
          <p>Website content, product descriptions, images, specifications, and displayed prices are provided for general information and may change. A website estimate or submitted quote request is not a binding offer, reservation, or confirmation that a product is available.</p>
          <p>Availability, condition, specifications, options, pricing, taxes, delivery charges, and timing must be confirmed in a written quote. A sale is subject to the final written order or sales agreement accepted by both parties.</p>
        </Section>
        <Section title="Pricing, payment, and orders">
          <p>Any deposit, payment schedule, accepted payment method, balance due date, and other order conditions will be stated in the written quote or sales agreement. Do not rely on a verbal statement or an online estimate as a substitute for those written terms.</p>
          <p>We may correct typographical, calculation, or listing errors and will clarify material changes before accepting an order.</p>
        </Section>
        <Section title="Product condition and descriptions">
          <p>Container condition, age, appearance, dimensions, equipment, and included features can vary by unit. Photos may be representative unless the written quote identifies a specific unit. Ask us to confirm the condition, included components, and any exclusions for the unit being quoted.</p>
          <p>Modifications, equipment, and custom work must be described in the written quote. Changes requested after acceptance may affect price and timing and require written approval.</p>
        </Section>
        <Section title="Delivery and site responsibility">
          <p>Delivery is quoted separately after review of the delivery ZIP or postal code, full address, access route, and placement area. Delivery is subject to vehicle access, site conditions, local restrictions, and the terms in the written quote.</p>
          <p>The customer is responsible for ensuring the delivery site is prepared and that the truck has a safe, clear route and sufficient overhead and side clearance to maneuver and place the container. Unless the written quote expressly includes additional work, delivery is placement-only and does not include site preparation, permits, utility connections, or moving items at the property.</p>
        </Section>
        <Section title="Cancellations, returns, and refunds">
          <p>Cancellation, return, and refund terms depend on the product, order status, any custom work or procurement already undertaken, the written sales agreement, and applicable law. Contact us promptly in writing if you need to request a change or cancellation. The order-specific written agreement controls where it contains applicable terms.</p>
          <p>See our <Link href="/refund-cancellation" className="text-primary hover:underline">Refund & Cancellation Policy</Link> for the request process.</p>
        </Section>
        <Section title="Website use and intellectual property">
          <p>You agree not to misuse the website, interfere with its operation, attempt unauthorized access, or submit unlawful, misleading, or harmful content. Website text, branding, graphics, and other materials are owned by Built Box Containers or used with permission and may not be copied or reused without authorization, except as permitted by law.</p>
        </Section>
        <Section title="Third-party services and links">
          <p>The website may link to or use third-party services. We are not responsible for content, availability, or privacy practices controlled by those third parties. Your use of those services may be subject to their separate terms.</p>
        </Section>
        <Section title="Disclaimers and limitation">
          <p>The website is provided on an “as available” basis. To the extent permitted by law, we do not warrant that the website will be uninterrupted or error-free. Nothing in these terms limits rights or remedies that cannot legally be excluded. Product warranties, if any, are only those expressly stated in the applicable written sales agreement or manufacturer documentation.</p>
        </Section>
        <Section title="Governing law and updates">
          <p>Any governing-law, venue, dispute-resolution, and other sale-specific terms should be stated in the applicable written sales agreement. We may update these website terms by posting a revised version with a new effective date.</p>
        </Section>
        <Section title="Contact">
          <p>Built Box Containers · <a className="text-primary hover:underline" href="mailto:info@builtboxcontainer.com">info@builtboxcontainer.com</a> · <a className="text-primary hover:underline" href="tel:8882664512">888-266-4512</a></p>
          <p>2820 W 500 S, Salt Lake City, UT 84104</p>
        </Section>
        <p className="border-t border-border pt-6 text-xs text-muted-foreground">This is a general website terms draft and does not replace a sales contract or legal review. Have it reviewed for your business model and the states or provinces where you sell and deliver.</p>
        <Link href="/" className="inline-flex text-sm font-semibold text-primary hover:underline">Return to home</Link>
      </article>
    </div>
  );
}
