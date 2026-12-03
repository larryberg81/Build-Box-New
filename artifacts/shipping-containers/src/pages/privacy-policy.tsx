import { Link } from "wouter";
import { Mail, MapPin, Phone } from "lucide-react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-display font-bold uppercase">{title}</h2>
    <div className="space-y-3 text-sm leading-7 text-muted-foreground">{children}</div>
  </section>
);

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background pt-16">
      <header className="border-b border-border bg-card py-14">
        <div className="container mx-auto max-w-4xl px-4 md:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Legal information</p>
          <h1 className="text-4xl font-display font-bold uppercase tracking-tight md:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Effective date: December 3, 2026</p>
          <p className="mt-4 max-w-2xl text-muted-foreground">This policy explains how Built Box Containers collects, uses, and shares information when you visit our website or contact us about containers, equipment, modifications, or delivery.</p>
        </div>
      </header>
      <article className="container mx-auto max-w-4xl space-y-10 px-4 py-12 md:px-8">
        <Section title="Information we collect">
          <p>Depending on how you use the site, we may collect information you provide, such as your name, email address, telephone number, delivery address, ZIP or postal code, requested products, container size, configuration, modification or genset selections, and messages or other details you submit.</p>
          <p>Our website and service providers may also receive technical information such as browser type, device information, pages visited, approximate location derived from network information, and cookie or similar technology data.</p>
        </Section>
        <Section title="How we use information">
          <p>We use information to respond to inquiries, prepare and follow up on quotes, check inventory, evaluate delivery requirements, communicate about orders, provide customer support, maintain site security, improve the website, and meet legal obligations.</p>
          <p>Submitting a quote or contact form does not by itself create a purchase contract.</p>
        </Section>
        <Section title="How information may be shared">
          <p>We may share relevant information with service providers that help operate the website, process communications or payments, arrange transportation, or support fulfillment and customer service. We may also disclose information when required by law, to protect rights and safety, or in connection with a business transfer.</p>
          <p>We do not sell personal information in exchange for money. We do not authorize service providers to use information for purposes outside the services they provide to us.</p>
        </Section>
        <Section title="Cookies and analytics">
          <p>The website or its service providers may use cookies and similar technologies for essential site functions, preferences, security, and website analytics. You can manage cookies through your browser settings; disabling some cookies may affect site functionality.</p>
        </Section>
        <Section title="Data retention and security">
          <p>We retain information for as long as reasonably necessary for the purposes described in this policy, including responding to requests, maintaining business records, resolving disputes, and meeting legal requirements. We use reasonable administrative and technical safeguards, but no method of transmission or storage can be guaranteed to be completely secure.</p>
        </Section>
        <Section title="Your choices and privacy rights">
          <p>Depending on where you live, you may have rights to request access to, correction of, or deletion of certain personal information, or to object to or limit certain processing. To make a request, contact us using the details below. We may need to verify your identity and may retain information where the law permits or requires it.</p>
        </Section>
        <Section title="Third-party websites and children">
          <p>Our website may link to third-party websites. Their privacy practices are governed by their own policies. This website is not directed to children under 13, and we do not knowingly collect personal information from children under 13.</p>
        </Section>
        <Section title="Changes to this policy">
          <p>We may update this policy from time to time. The effective date above indicates when the current version was last published. Material changes will be reflected on this page.</p>
        </Section>
        <Section title="Contact us">
          <p>For privacy questions or requests, contact Built Box Containers:</p>
          <div className="space-y-2">
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><a className="hover:text-primary" href="mailto:info@builtboxcontainer.com">info@builtboxcontainer.com</a></p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><a className="hover:text-primary" href="tel:8882664512">888-266-4512</a></p>
            <p className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 text-primary" />2820 W 500 S, Salt Lake City, UT 84104</p>
          </div>
        </Section>
        <p className="border-t border-border pt-6 text-xs text-muted-foreground">This page is a general website privacy notice, not a representation that the site meets every privacy-law requirement. Have the final policy reviewed for the jurisdictions where you do business and the analytics, advertising, payment, and form services actually used on the site.</p>
        <Link href="/" className="inline-flex text-sm font-semibold text-primary hover:underline">Return to home</Link>
      </article>
    </div>
  );
}
