import { Link } from "wouter";
import { Mail, Phone } from "lucide-react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-display font-bold uppercase">{title}</h2>
    <div className="space-y-3 text-sm leading-7 text-muted-foreground">{children}</div>
  </section>
);

export default function RefundCancellation() {
  return (
    <div className="min-h-screen bg-background pt-16">
      <header className="border-b border-border bg-card py-14">
        <div className="container mx-auto max-w-4xl px-4 md:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Order information</p>
          <h1 className="text-4xl font-display font-bold uppercase tracking-tight md:text-5xl">Refund & Cancellation</h1>
          <p className="mt-4 text-sm text-muted-foreground">Effective date: December 3, 2026</p>
          <p className="mt-4 max-w-2xl text-muted-foreground">This policy explains how to submit a cancellation, return, or refund request. The terms in your accepted written quote or sales agreement and applicable law govern the outcome.</p>
        </div>
      </header>
      <article className="container mx-auto max-w-4xl space-y-10 px-4 py-12 md:px-8">
        <Section title="Contact us before cancelling">
          <p>Submit cancellation or change requests in writing as soon as possible, using the email address below. Include your name, order or quote number, product description, and the reason for the request. A request is not effective until we acknowledge it in writing.</p>
          <p>Timing matters. A container may already have been reserved, transported, modified, fabricated, or specially procured after an order is accepted.</p>
        </Section>
        <Section title="Order-specific cancellation terms">
          <p>The deposit amount and payment schedule, cancellation conditions, and any applicable charges are stated in the quote and sales contract provided to the customer after an order is placed. Those order documents set out the terms that apply to the specific purchase.</p>
          <p>Please review your quote and sales contract for the terms applicable to your order. If you have a question or need to request a cancellation, contact us in writing using the details below.</p>
        </Section>
        <Section title="Custom modifications and special orders">
          <p>For modified, fabricated, configured, or specially sourced products, any order-specific cancellation or return conditions are stated in the quote and sales contract provided after the order is placed.</p>
        </Section>
        <Section title="Returns and product issues">
          <p>Containers and equipment are large freight items, so a return may require inspection, transportation arrangements, and written authorization. Contact us promptly if the delivered product appears damaged, incomplete, or materially different from the written order. Keep photographs, delivery paperwork, and order details available.</p>
          <p>Do not arrange return transportation or send a product back without written instructions from us.</p>
        </Section>
        <Section title="Refund review and processing">
          <p>When a refund is approved, we will confirm the approved amount and method in writing. Any processing time depends on the payment method, financial institution, and applicable legal requirements. Where permitted, refunds will generally be returned through the original payment method unless another method is agreed in writing.</p>
        </Section>
        <Section title="How to submit a request">
          <p>Contact Built Box Containers:</p>
          <div className="space-y-2">
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><a className="hover:text-primary" href="mailto:info@builtboxcontainer.com">info@builtboxcontainer.com</a></p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><a className="hover:text-primary" href="tel:8882664512">888-266-4512</a></p>
            <p>2820 W 500 S, Salt Lake City, UT 84104</p>
          </div>
        </Section>
        <p className="border-t border-border pt-6 text-xs text-muted-foreground">This page explains how to contact us about a cancellation, return, or refund. The quote and sales contract issued for your order contain the applicable deposit, cancellation, and refund terms.</p>
        <Link href="/" className="inline-flex text-sm font-semibold text-primary hover:underline">Return to home</Link>
      </article>
    </div>
  );
}
