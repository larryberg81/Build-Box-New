import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type Guide = {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  intro: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
};

const GUIDES: Guide[] = [
  {
    slug: "choose-shipping-container-size",
    title: "How to Choose the Right Shipping Container Size",
    description: "Compare 10ft, 20ft, 30ft and 40ft shipping containers. Learn how to choose a container size based on storage volume, site access, doors and delivery constraints.",
    readTime: "6 min read",
    intro: "The right shipping container size depends on what you need to store, how much room you have, and whether a delivery truck can safely place the unit at your site. Start with the items and access requirements—not just the lowest purchase price.",
    sections: [
      { heading: "10ft containers: compact storage", paragraphs: ["A 10ft container can suit tools, seasonal equipment, inventory and smaller storage areas where a longer unit will not fit. Measure the usable site area and the truck's approach before choosing a compact container; a small footprint does not remove the need for delivery clearance."] },
      { heading: "20ft containers: a versatile middle ground", paragraphs: ["A 20ft container is a practical option for many residential, commercial and jobsite storage needs. It offers more capacity than a 10ft unit while generally requiring less space than a 40ft container. Consider door access, aisle space and the largest items that must pass through the opening."] },
      { heading: "30ft and 40ft containers: more storage volume", paragraphs: ["A 30ft unit can bridge the gap when 20ft is not enough and the site cannot accommodate a 40ft container. A 40ft container provides a longer storage footprint for larger inventories, equipment and project materials. Confirm the full delivery route and placement area before selecting either size."] },
      { heading: "When a High Cube may help", paragraphs: ["High Cube containers provide additional interior height compared with standard-height units of the same nominal length. That extra headroom can help with taller equipment, shelving or a planned conversion. Compare the actual specification sheet for the exact model rather than relying on nominal labels alone."] },
      { heading: "Measure before you request a quote", bullets: ["Measure the available placement area, including room for doors to open.", "List the largest or heaviest items you plan to store.", "Check overhead obstructions, gates, turning space and ground conditions.", "Tell us whether you need side access, a roll-up door, insulation, heating or another modification.", "Provide the delivery ZIP or postal code and full site address for an address-specific delivery review."] }
    ],
    faqs: [
      { question: "Is a 20ft or 40ft container better?", answer: "A 20ft unit may be easier to place where space is limited; a 40ft unit provides more length and storage volume. The better choice depends on your inventory, available footprint and delivery access." },
      { question: "Should I choose a High Cube container?", answer: "Consider a High Cube if you need extra vertical clearance for equipment, shelving or a conversion. Check the exact interior height and door opening dimensions for the unit being quoted." },
      { question: "Can any site receive a 40ft container?", answer: "No. Access depends on the delivery vehicle, approach, turning room, overhead clearance, ground conditions and placement area. These details should be reviewed before delivery is scheduled." }
    ],
    related: [{ label: "Browse containers", href: "/containers" }, { label: "Check availability", href: "/availability" }]
  },
  {
    slug: "used-vs-one-trip-shipping-containers",
    title: "Used vs. One-Trip Shipping Containers: What Should You Buy?",
    description: "Understand the difference between used and one-trip shipping containers, what condition details to check, and how to choose the right unit for storage or a conversion.",
    readTime: "6 min read",
    intro: "When comparing shipping containers, condition matters as much as size. A one-trip container and a used container can both be suitable choices, but they serve different budgets and appearance requirements. Ask for the condition and specifications of the actual unit being quoted.",
    sections: [
      { heading: "What does one-trip mean?", paragraphs: ["A one-trip container is generally a new-build unit that has made one loaded journey from its manufacturing origin. It is typically selected by buyers who prefer cleaner appearance and less prior service history. One-trip does not mean that every unit is identical; inspect the specific container and confirm its manufacturing and condition details."] },
      { heading: "What to expect from a used container", paragraphs: ["Used containers have been in service and may show dents, surface rust, paint wear, floor marks or repaired areas. Cosmetic wear does not automatically mean a container is unsuitable. The important questions are whether it is appropriate for the intended use, whether the doors and seals function properly, and whether there are holes, significant corrosion or structural damage."] },
      { heading: "A practical inspection checklist", bullets: ["Look over the roof and upper rails for corrosion, damage or signs of water entry.", "Check door operation, locking bars, hinges and rubber seals.", "Inspect the floor for soft spots, damage, contamination or strong odors.", "Look at corner castings, corner posts and lower rails for impact damage or deformation.", "Ask for current photos and a written description of known repairs or defects."] },
      { heading: "Choose based on how you will use it", paragraphs: ["For basic equipment or material storage, a sound used unit may provide the value you need. For a customer-facing installation, retail conversion or project where appearance matters, a one-trip unit may be worth considering. If you plan to cut openings, add windows or install insulation, discuss the modification plan before selecting the container."] },
      { heading: "Questions to ask before buying", bullets: ["Is the quoted unit used or one-trip, and what condition is recorded?", "Are photos of the actual unit available?", "Are there known repairs, leaks or floor issues?", "What is included in the quoted price, and what is quoted separately?", "Has delivery access and placement been reviewed for my address?"] }
    ],
    faqs: [
      { question: "Does one-trip mean the container is unused?", answer: "No. One-trip generally means it has completed one loaded journey. It may have handling marks or minor wear, so review the actual unit's condition." },
      { question: "Is a used shipping container still weather-tight?", answer: "Condition varies by unit. Ask the seller to confirm the specific condition, check for holes or leaks, and provide photos or inspection details before purchase." },
      { question: "Which type is better for a container conversion?", answer: "Both may work. Appearance, existing condition, planned openings, structural requirements and budget should guide the choice. Have the modification scope reviewed before ordering." }
    ],
    related: [{ label: "Compare container options", href: "/containers" }, { label: "Request a quote", href: "/quote" }]
  },
  {
    slug: "shipping-container-delivery-site-preparation",
    title: "Shipping Container Delivery: Site Preparation Checklist",
    description: "Prepare your property for shipping container delivery. Review access, ground conditions, overhead clearance, placement space and details needed for an accurate delivery quote.",
    readTime: "5 min read",
    intro: "A successful container delivery starts with an accurate site review. A container may fit on the property but still be difficult to deliver if the truck cannot approach, turn, unload or safely place it. Share site details before confirming the delivery arrangement.",
    sections: [
      { heading: "Choose a suitable placement area", paragraphs: ["Select a firm, reasonably level area that can support the loaded delivery equipment and the container's intended use. Soft ground, steep slopes, drainage channels and recently disturbed soil can create placement problems. The appropriate base depends on soil, container size, loading and local site conditions."] },
      { heading: "Check the entire truck route", bullets: ["Measure gate openings and narrow access points.", "Look for tight turns, low branches, wires, roof overhangs and other overhead obstructions.", "Check for steep approaches, soft shoulders, ditches or sharp changes in grade.", "Confirm there is room for the delivery vehicle to stop and operate safely.", "Tell the delivery coordinator about restricted access, shared driveways or time limits."] },
      { heading: "Plan the final position", paragraphs: ["Think about which way the cargo doors should face, whether the doors can swing open fully, and whether you need access along one or both sides. Leave room for routine loading, maintenance and any planned modifications. If the container will sit near a building, fence or property line, confirm applicable local requirements before delivery."] },
      { heading: "Understand placement and unloading", paragraphs: ["The delivery method and vehicle depend on container size, route and site conditions. Do not assume every truck can place a container in the same way or reach over obstacles. Built Box reviews the address and site details before confirming the delivery arrangement and any delivery charge."] },
      { heading: "Information to send with your quote request", bullets: ["Delivery ZIP or postal code and full street address.", "Container size and quantity.", "Photos of the entrance, route and proposed placement area.", "Approximate gate width and any overhead restrictions you know about.", "Ground surface, slope and any access restrictions.", "Preferred door orientation and placement location."] }
    ],
    faqs: [
      { question: "Does the delivery price include placement?", answer: "The delivery arrangement and charge are confirmed after reviewing the delivery address and site access. Ask for the exact placement scope in your quote." },
      { question: "Can a container be placed on grass or dirt?", answer: "It depends on ground firmness, moisture, slope, vehicle access and the intended load. The site should be assessed before delivery is scheduled." },
      { question: "What photos should I send for a delivery quote?", answer: "Photos of the entrance, driveway or access route, overhead obstructions and intended placement area are useful. Include measurements where possible." }
    ],
    related: [{ label: "Check availability and delivery", href: "/availability" }, { label: "Request a quote", href: "/quote" }]
  },
  {
    slug: "reefer-container-power-requirements",
    title: "Reefer Container Power Requirements: What to Check First",
    description: "Learn what electrical and site details to confirm before buying or renting a refrigerated shipping container, including voltage, phase, frequency and backup power.",
    readTime: "6 min read",
    intro: "A refrigerated shipping container (reefer) needs a suitable electrical supply and enough space for airflow and service access. Power requirements vary by refrigeration unit and configuration. Confirm the data plate and manufacturer documentation for the exact reefer before arranging installation.",
    sections: [
      { heading: "Start with the reefer unit's data plate", paragraphs: ["Do not choose a power connection based only on the word 'reefer' or on another container's specifications. Record the required voltage, phase, frequency, rated current and connector details from the specific refrigeration unit's data plate or manufacturer manual. Have a qualified electrician verify that the site's supply matches those requirements."] },
      { heading: "Check the site electrical supply", bullets: ["Confirm the available voltage and whether the supply is single-phase or three-phase.", "Verify frequency and circuit capacity against the reefer manufacturer's requirements.", "Check the required receptacle, cable and protective devices.", "Plan safe cable routing and protection from vehicle movement, water and physical damage.", "Confirm local electrical code requirements with a qualified electrician."] },
      { heading: "Plan airflow and operating space", paragraphs: ["Reefers need unobstructed airflow around the refrigeration machinery and sufficient access for cleaning and maintenance. Avoid blocking air inlets or outlets with walls, stored goods or temporary covers. Follow the manufacturer's clearance and operating instructions for the model."] },
      { heading: "Backup power and gensets", paragraphs: ["If reliable shore power is unavailable, a compatible generator or reefer genset may be part of the solution. Confirm the refrigeration unit's electrical load, starting characteristics, voltage and frequency requirements, and the genset's output and connection method. A qualified technician should verify compatibility before the equipment is put into service."] },
      { heading: "Temperature and cargo planning", paragraphs: ["Choose a reefer based on the required operating temperature and the cargo's handling requirements. A reefer is designed to maintain conditions for properly prepared cargo; it should not be assumed to rapidly cool warm product or compensate for poor loading and airflow. Follow cargo-specific procedures and the refrigeration manufacturer's guidance."] }
    ],
    faqs: [
      { question: "Do all reefer containers use the same voltage?", answer: "No. Requirements vary by refrigeration unit, model and configuration. Use the actual unit's data plate and manufacturer documentation." },
      { question: "Can I power a reefer with a household outlet?", answer: "Do not assume so. Many reefer units require an industrial electrical supply. Have an electrician compare the site's supply with the exact reefer specifications." },
      { question: "Can a genset run a reefer container?", answer: "A compatible genset may provide power where shore power is unavailable. Output, voltage, frequency, load and connection compatibility must be checked for the specific reefer." }
    ],
    related: [{ label: "Explore reefer and container options", href: "/containers" }, { label: "Explore reefer gensets", href: "/gensets" }]
  },
  {
    slug: "shipping-container-modification-planning",
    title: "Shipping Container Modifications: Plan Before You Cut",
    description: "Explore common shipping container modifications such as roll-up doors, personnel doors, windows, insulation, HVAC and electrical packages—and what to plan before work begins.",
    readTime: "6 min read",
    intro: "A shipping container can be adapted for storage, workspaces, retail, equipment access and other uses. The best results come from defining the purpose, layout, utilities and structural requirements before fabrication begins.",
    sections: [
      { heading: "Define the intended use first", paragraphs: ["Start with the container's job: secure storage, a workshop, a site office, retail space or another application. The intended use determines door locations, access, insulation, ventilation, electrical needs, finishes and whether plumbing or climate control is required."] },
      { heading: "Common modification options", bullets: ["Roll-up doors or personnel doors for access.", "Windows, service openings and counters for visibility or customer interaction.", "Insulation and interior lining for thermal control.", "HVAC or ventilation equipment for the intended occupancy and climate.", "Electrical packages, lighting and outlets designed around the equipment load.", "Shelving, partitions, ramps, security features and custom paint."] },
      { heading: "Structural changes need proper review", paragraphs: ["Cutting openings into container walls or changing load-bearing components can affect structural performance. The corner posts, rails and other structural members must be considered in the design. Significant openings, stacking, joining containers or supporting roof loads may require engineering review and reinforcement by qualified professionals."] },
      { heading: "Plan utilities and environmental conditions", paragraphs: ["List the equipment that will operate inside the container and its electrical demand. Consider ventilation, condensation, insulation, drainage, lighting, cable entry and access for future maintenance. The right approach varies with climate, occupancy and the materials stored inside."] },
      { heading: "Check approvals before fabrication", paragraphs: ["Local zoning, building, fire, electrical and accessibility requirements may apply depending on the site and intended use. Requirements differ by jurisdiction. Confirm applicable approvals with the local authority and qualified design professionals before ordering extensive modifications."] },
      { heading: "Prepare a useful modification brief", bullets: ["Describe the intended use and where the container will be installed.", "Provide a sketch showing doors, windows, partitions and equipment.", "List electrical, HVAC, insulation and ventilation requirements.", "Identify any openings, stacking or structural changes.", "Share site photos and delivery access information.", "Ask for the scope, exclusions, price and schedule to be stated in the written quote."] }
    ],
    faqs: [
      { question: "Can a shipping container have windows and doors added?", answer: "Yes, these are common modification requests. Their placement and size should be planned carefully because cutting openings can affect structural performance." },
      { question: "Do modified containers need permits?", answer: "It depends on location, intended use, installation and the scope of work. Check with the local authority before fabrication or installation." },
      { question: "Can insulation and HVAC be added?", answer: "They can be part of a modification plan. The appropriate materials and equipment depend on climate, use, ventilation and electrical capacity." }
    ],
    related: [{ label: "View container modification ideas", href: "/projects" }, { label: "Browse containers", href: "/containers" }]
  },
  {
    slug: "underslung-vs-clip-on-reefer-gensets",
    title: "Underslung vs. Clip-On Reefer Gensets: How to Compare",
    description: "Compare underslung and clip-on reefer gensets by mounting arrangement, trailer compatibility, portability, electrical output, service access and operating needs.",
    readTime: "5 min read",
    intro: "A reefer genset supplies electrical power to a refrigerated container when a suitable fixed power connection is not available. Underslung and clip-on designs solve this problem in different ways. The right option depends on the trailer, container, operating route and refrigeration unit.",
    sections: [
      { heading: "What is an underslung genset?", paragraphs: ["An underslung genset is mounted beneath a compatible trailer or chassis and travels with that equipment. It can suit operations where the same trailer configuration is used regularly. Confirm the mounting system, frame dimensions, weight, ground clearance and service access for the exact equipment."] },
      { heading: "What is a clip-on genset?", paragraphs: ["A clip-on genset is designed to attach to a compatible container or reefer arrangement rather than remain permanently mounted beneath one trailer. This can offer flexibility when equipment is moved between suitable transport configurations. Confirm the required mounting points, handling method, weight and compatibility before purchase."] },
      { heading: "Compare the details that affect compatibility", bullets: ["Reefer unit voltage, phase, frequency and electrical load.", "Genset rated output and starting-load capability.", "Mounting arrangement and compatibility with the container or chassis.", "Weight, dimensions, ground clearance and axle or trailer limits.", "Fuel capacity, expected operating duration and refueling access.", "Controller functions, safety protections, service support and parts availability."] },
      { heading: "Match the genset to the operating pattern", paragraphs: ["For a dedicated trailer fleet, a compatible underslung unit may fit the workflow. For operations that need to move power equipment among compatible containers or trailers, a clip-on arrangement may be worth evaluating. Neither design is universally better; compatibility and maintenance support should decide the selection."] },
      { heading: "Confirm before ordering", paragraphs: ["Provide the reefer make and model, its electrical data plate, container size, trailer or chassis details, operating environment and expected duty cycle. Ask the supplier or qualified refrigeration technician to confirm the complete configuration in writing."] }
    ],
    faqs: [
      { question: "Is an underslung genset permanently attached to the trailer?", answer: "It is designed to mount beneath a compatible chassis or trailer. The specific mounting and removal procedure depends on the model and installation." },
      { question: "Can one genset work with any reefer container?", answer: "No. Electrical output, connector, mounting arrangement and operating requirements must match the reefer and transport configuration." },
      { question: "Which genset is better for a fleet?", answer: "It depends on how trailers and containers are assigned, moved and serviced. Compare mounting compatibility, portability, operating hours and support before deciding." }
    ],
    related: [{ label: "Browse reefer gensets", href: "/gensets" }, { label: "Contact Built Box", href: "/contact" }]
  }
];

export default function Guides() {
  const [location] = useLocation();
  const slug = location.split("?")[0].replace(/\/+$/, "").split("/").pop() ?? "";
  const guide = GUIDES.find(item => item.slug === slug);

  if (!guide) {
    return (
      <main className="min-h-screen bg-background pt-28">
        <div className="container mx-auto max-w-4xl px-4 py-16">
          <h1 className="text-3xl font-display font-bold uppercase">Guide not found</h1>
          <Link href="/resources" className="mt-6 inline-flex items-center gap-2 text-primary"><ArrowLeft className="h-4 w-4" /> Back to resources</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background pt-20">
      <article className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: guide.faqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
        }).replace(/</g, "\u003c") }} />
        <Link href="/resources" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> All buying guides
        </Link>
        <header className="mb-10 border-b border-border pb-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Built Box Buying Guide · {guide.readTime}</p>
          <h1 className="mb-5 text-4xl font-display font-bold uppercase leading-tight tracking-tight md:text-5xl">{guide.title}</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">{guide.intro}</p>
        </header>

        <div className="space-y-10">
          {guide.sections.map(section => (
            <section key={section.heading}>
              <h2 className="mb-4 text-2xl font-display font-bold uppercase tracking-tight">{section.heading}</h2>
              {section.paragraphs?.map(paragraph => <p key={paragraph} className="mb-4 leading-8 text-muted-foreground">{paragraph}</p>)}
              {section.bullets && (
                <ul className="space-y-3">
                  {section.bullets.map(item => (
                    <li key={item} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" /> <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-12 border-t border-border pt-10">
          <h2 className="mb-6 text-2xl font-display font-bold uppercase">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {guide.faqs.map(faq => (
              <div key={faq.question}>
                <h3 className="mb-2 text-lg font-semibold">{faq.question}</h3>
                <p className="leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="Related pages" className="mt-12 border-t border-border pt-8">
          <h2 className="mb-4 text-xl font-display font-bold uppercase">Explore Built Box</h2>
          <div className="flex flex-wrap gap-3">
            {guide.related.map(item => (
              <Link key={item.href} href={item.href} className="inline-flex items-center gap-2 border border-border px-4 py-3 text-sm font-bold uppercase tracking-wide hover:border-primary hover:text-primary">
                {item.label} <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </nav>
        <div className="mt-10 bg-card p-6 md:p-8">
          <h2 className="mb-3 text-2xl font-display font-bold uppercase">Need help choosing?</h2>
          <p className="mb-6 text-muted-foreground">Share your intended use, location and site requirements. Built Box can review current options and prepare a quote with delivery details confirmed for your address.</p>
          <Link href="/quote" className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold uppercase text-primary-foreground hover:bg-primary/90">Request a quote <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </article>
    </main>
  );
}
