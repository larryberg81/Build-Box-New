import { useState, useMemo, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { Check, ChevronDown, ChevronUp, Truck, MapPin, MessageCircle, X, Send, Zap } from "lucide-react";
import { CONTAINERS as CATALOG_CONTAINERS } from "@/data/containers";
import { calculateQuoteEstimate, toQuoteContainer } from "@/lib/quote-pricing";
import { apiUrl } from "@/lib/api";
import { CANADIAN_PROVINCES, useMarket } from "@/contexts/market";

// ── Quote view of the shared container catalog ───────────────────────────────
const CONTAINERS = CATALOG_CONTAINERS.map(toQuoteContainer);

const COLOR_OPTIONS: Record<string, { id: string; label: string; hex: string }[]> =
  Object.fromEntries(
    CATALOG_CONTAINERS
      .filter(container => container.colorOptions?.length)
      .map(container => [
        container.id,
        container.colorOptions!.map(({ id, name, hex }) => ({ id, label: name, hex })),
      ]),
  );

const CONFIGURATION_OPTIONS: Record<string, { id: string; label: string }[]> =
  Object.fromEntries(
    CATALOG_CONTAINERS
      .filter(container => container.configurationOptions?.length)
      .map(container => [
        container.id,
        container.configurationOptions!.map(({ id, name }) => ({ id, label: name })),
      ]),
  );

// Delivery fee: 10ft = $380, everything else = $580
const DELIVERY_FEE = (sizeGroup: string) => sizeGroup === "10" ? 380 : 580;

const CONDITION_COLORS: Record<string, string> = {
  Used:     "bg-muted text-muted-foreground",
  New:      "bg-emerald-900/60 text-emerald-300",
  Modified: "bg-primary/20 text-primary",
  Reefer:   "bg-blue-900/60 text-blue-300",
};

const MODIFICATIONS = [
  { id: "rollup",     label: "Roll-up Door",          price: 650,  desc: "Forklift-friendly full-width access" },
  { id: "windows",    label: "Windows (x2)",          price: 480,  desc: "Security-barred steel-frame windows" },
  { id: "hvac",       label: "HVAC Unit",             price: 1800, desc: "Climate control for offices or cold storage" },
  { id: "electrical", label: "Electrical Package",    price: 1200, desc: "Panel, outlets, LED lighting" },
  { id: "insulation", label: "Spray Foam Insulation", price: 900,  desc: "Full interior insulation" },
  { id: "paint",      label: "Custom Paint",          price: 350,  desc: "Any RAL color, industrial-grade finish" },
  { id: "shelving",   label: "Interior Shelving",     price: 420,  desc: "Heavy-duty bolt-in racking" },
  { id: "vent",       label: "Vents (x4)",            price: 220,  desc: "Anti-condensation louvered vents" },
];

const GENSET_ADDONS = [
  { id: "gs-none",    label: "No Genset",                   price: 0,     desc: "Skip genset — power connection not required" },
  { id: "gs-gm460",   label: "Genmark GM-460 (4.6 kW)",    price: 4200,  desc: "Lightest & quietest — 20ft reefers, urban sites" },
  { id: "gs-ct6300",  label: "Carrier GEN 6300 (6.3 kW)",  price: 5500,  desc: "Compact Kubota engine, ideal for 20ft" },
  { id: "gs-tk800",   label: "Thermo King UT-800 (8 kW)",  price: 7200,  desc: "Best-selling TK model — all reefer sizes" },
  { id: "gs-ct7500",  label: "Carrier GEN 7500 (7.5 kW)",  price: 7000,  desc: "Fleet favorite — APX+ controller, 20–40ft" },
  { id: "gs-gm750",   label: "Genmark GM-750 (7.5 kW)",    price: 6800,  desc: "Best value in class — 20/30/40ft" },
  { id: "gs-rg6500",  label: "ReeGen RG-6500 Eco (hybrid)", price: 8400, desc: "Hybrid diesel-electric, ultra-low noise" },
  { id: "gs-tk1000",  label: "Thermo King UT-1000 (10 kW)", price: 8900, desc: "Heavy-duty 4-cylinder — 40ft & HC" },
  { id: "gs-rg9000",  label: "ReeGen RG-9000 Pro (hybrid)", price: 11200, desc: "High-output hybrid, cloud monitoring" },
];

const RENTAL_DURATIONS = [
  { id: "1mo",  label: "1 Month",   months: 1,  discount: 0 },
  { id: "3mo",  label: "3 Months",  months: 3,  discount: 0.05 },
  { id: "6mo",  label: "6 Months",  months: 6,  discount: 0.10 },
  { id: "12mo", label: "12 Months", months: 12, discount: 0.15 },
];

// ── Delivery timeline ────────────────────────────────────────────────────────
const DEPOT_STATES = new Set(["WA","CA","AZ","CO","TX","IL","GA","NY","FL"]);
const NEAR_STATES  = new Set([
  "OR","ID","NV","MT","UT","NM","KS","OK","MO","LA","MS","AL","TN","NC","SC",
  "VA","MD","PA","NJ","CT","MA","RI","IN","OH","MI","WI","MN","IA","NE","SD","ND","KY","WV","DE",
]);

function getDelivery(state: string, market: "US" | "CA") {
  if (!state)                     return { days: market === "CA" ? "7 – 14 business days" : "3 – 5 business days", label: `Select a ${market === "CA" ? "province" : "state"} to see your estimated window`, color: "text-muted-foreground" };
  if (market === "CA")            return { days: "7 – 14 business days", label: "Cross-border delivery — final timing confirmed with your quote", color: "text-amber-400" };
  if (DEPOT_STATES.has(state))    return { days: "72 hours (3 days)",   label: "Depot in your state — fastest delivery",       color: "text-emerald-400" };
  if (NEAR_STATES.has(state))     return { days: "4 – 5 business days", label: "Regional delivery from nearest depot",          color: "text-amber-400"   };
  return                                 { days: "5 business days",     label: "Long-haul delivery from nearest depot",         color: "text-muted-foreground" };
}

const US_STATES: [string, string][] = [
  ["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],
  ["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["FL","Florida"],["GA","Georgia"],
  ["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],
  ["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],
  ["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],
  ["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],
  ["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],
  ["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],
  ["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],
  ["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],
];

function SectionHeader({ step, title, subtitle }: { step: number; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <span className="inline-block bg-primary text-primary-foreground text-xs font-bold tracking-widest uppercase px-3 py-1 mb-3">
        Step {step}
      </span>
      <h2 className="text-2xl font-display font-bold uppercase tracking-tight">{title}</h2>
      {subtitle && <p className="text-muted-foreground mt-1 text-sm">{subtitle}</p>}
    </div>
  );
}

// ── Floating inquiry widget ──────────────────────────────────────────────────
function InquiryWidget({
  containerLabel,
  colorLabel,
  totalPrice,
  deliveryCity,
  deliveryState,
  deliveryZip,
  mode,
}: {
  containerLabel: string;
  colorLabel?: string;
  totalPrice: number;
  deliveryCity: string;
  deliveryState: string;
  deliveryZip: string;
  mode: "purchase" | "rental";
}) {
  const { market, currency, cadRate, formatMoney } = useMarket();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deliveryError, setDeliveryError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", message: "" });
  const configuredContainerLabel = colorLabel ? `${containerLabel} — ${colorLabel}` : containerLabel;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryCity.trim() || !deliveryZip.trim()) {
      setDeliveryError("Enter a delivery city and ZIP or postal code in Delivery Location before sending.");
      return;
    }
    setDeliveryError("");
    setLoading(true);
    try {
      const body = {
        subject: `Built Box Containers — Quote Inquiry: ${configuredContainerLabel}`,
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        container: configuredContainerLabel,
        mode,
        estimate: `${formatMoney(totalPrice)} ${currency} (incl. delivery)`,
        country: market === "CA" ? "Canada" : "United States",
        delivery_city: deliveryCity.trim(),
        delivery_state: deliveryState || "Not specified",
        delivery_zip: deliveryZip.trim(),
        message: form.message || defaultMessage,
      };
      const res = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        alert("Submission failed — please try again or email us directly.");
      }
    } catch {
      alert("Network error — please email us at info@builtboxcontainer.com");
    } finally {
      setLoading(false);
    }
  };

  const defaultMessage = `Hi, I'm interested in the ${configuredContainerLabel} (${mode === "purchase" ? "purchase" : "rental"})${
    deliveryCity || deliveryState
      ? ` — delivery to ${[deliveryCity, deliveryState].filter(Boolean).join(", ")}${deliveryZip ? ` ${deliveryZip}` : ""}`
      : ""
  }. My estimated total is ${formatMoney(totalPrice)} ${currency}. Please send me a formal quote.`;

  return (
    <>
      {/* Floating button */}
      <button
        data-testid="inquiry-widget-toggle"
        onClick={() => { setOpen(v => !v); setSubmitted(false); }}
        className="fixed bottom-6 left-4 md:left-6 z-50 flex items-center gap-2 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-sm h-12 px-5 shadow-2xl hover:bg-primary/90 transition-all"
      >
        {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
        {open ? "Close" : "Quick Inquiry"}
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed bottom-20 left-4 md:left-6 z-50 w-80 max-w-[calc(100vw-2rem)] bg-card border border-border shadow-2xl overflow-hidden">
          <div className="bg-primary px-5 py-4">
            <p className="text-primary-foreground font-display font-bold uppercase tracking-tight text-base">Quick Inquiry</p>
            <p className="text-primary-foreground/70 text-xs mt-0.5">We respond within 24 hours</p>
          </div>

          {submitted ? (
            <div className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Check className="h-6 w-6 text-primary" />
              </div>
              <p className="font-display font-bold uppercase text-lg mb-2">Got it!</p>
              <p className="text-sm text-muted-foreground">
                We'll reach out to <strong className="text-foreground">{form.email || "you"}</strong> within 24 hours with your formal quote.
              </p>
              <button onClick={() => { setOpen(false); setSubmitted(false); }} className="mt-5 w-full h-10 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors">
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 space-y-3">
              {/* Pre-filled context */}
              <div className="bg-background/60 border border-border p-3 text-xs text-muted-foreground space-y-1">
                <p><span className="font-bold text-foreground">Container:</span> {containerLabel}</p>
                <p><span className="font-bold text-foreground">Type:</span> {mode === "purchase" ? "Purchase" : "Rental"}</p>
                <p><span className="font-bold text-foreground">Estimate:</span> {formatMoney(totalPrice)} {currency} (incl. delivery)</p>
                {(deliveryCity || deliveryState) && (
                  <p>
                    <span className="font-bold text-foreground">Delivery to:</span>{" "}
                    {[deliveryCity, deliveryState].filter(Boolean).join(", ")}
                    {deliveryZip ? ` ${deliveryZip}` : ""}
                  </p>
                )}
              </div>

              <input
                required
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
              />
              <input
                required
                type="tel"
                placeholder="Phone number *"
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
              />
              <input
                required
                placeholder="Shipping address *"
                value={form.address}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
              />
              <textarea
                rows={3}
                value={form.message || defaultMessage}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full px-3 py-2 bg-background border border-border text-xs text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none leading-relaxed"
              />
              {deliveryError && (!deliveryCity.trim() || !deliveryZip.trim()) && (
                <p role="alert" className="text-xs text-destructive">{deliveryError}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-10 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? "Sending..." : <><span>Send Inquiry</span> <Send className="h-3.5 w-3.5" /></>}
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function Quote() {
  const { market, currency, cadRate, formatMoney } = useMarket();
  const search                                     = useSearch();
  const searchParams                               = new URLSearchParams(search);
  const requestedContainerId                       = searchParams.get("containerId");
  const requestedColorId                           = searchParams.get("color");
  const requestedConfigurationId                   = searchParams.get("configuration");
  const requestedColors                            = requestedContainerId ? COLOR_OPTIONS[requestedContainerId] ?? [] : [];
  const requestedConfigurations                    = requestedContainerId ? CONFIGURATION_OPTIONS[requestedContainerId] ?? [] : [];
  const initialContainerId                         = requestedContainerId && CONTAINERS.some(c => c.id === requestedContainerId)
    ? requestedContainerId
    : "20-used";
  const initialColorId                             = requestedColors.some(color => color.id === requestedColorId)
    ? requestedColorId ?? ""
    : requestedColors[0]?.id ?? "";
  const initialConfigurationId                     = requestedConfigurations.some(configuration => configuration.id === requestedConfigurationId)
    ? requestedConfigurationId ?? ""
    : requestedConfigurations[0]?.id ?? "";
  const [selectedContainer, setSelectedContainer] = useState<string>(initialContainerId);
  const [selectedColor, setSelectedColor]         = useState<string>(initialColorId);
  const [selectedConfiguration, setSelectedConfiguration] = useState<string>(initialConfigurationId);
  const [mode, setMode]                           = useState<"purchase" | "rental">("purchase");
  const [currentStep, setCurrentStep]             = useState<1 | 2 | 3 | 4 | 5>(1);
  const [wantsModifications, setWantsModifications] = useState<boolean | null>(null);
  const [wantsGenset, setWantsGenset] = useState<boolean | null>(null);
  const [selectedDuration, setSelectedDuration]   = useState<string>("3mo");
  const [selectedMods, setSelectedMods]           = useState<Set<string>>(new Set());
  const [selectedGenset, setSelectedGenset]       = useState<string>("gs-none");
  const [showBreakdown, setShowBreakdown]         = useState(false);
  const [selectedState, setSelectedState]         = useState<string>("");
  const [selectedCity, setSelectedCity]           = useState<string>("");
  const [zipCode, setZipCode]                     = useState<string>("");
  const [deliveryLocationError, setDeliveryLocationError] = useState("");
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const [sizeFilter, setSizeFilter]               = useState<string>("All");

  useEffect(() => {
    setSelectedState("");
    setSelectedCity("");
    setZipCode("");
    setDeliveryLocationError("");
  }, [market]);

  const handleFormalQuoteSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedCity.trim() || !zipCode.trim()) {
      setDeliveryLocationError("Enter a delivery city and ZIP or postal code to continue.");
      return;
    }
    setDeliveryLocationError("");
    setQuoteError("");
    setQuoteLoading(true);

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const field = (name: string) => String(values[name] ?? "").trim();
    const genset = GENSET_ADDONS.find(option => option.id === selectedGenset)!;
    const duration = RENTAL_DURATIONS.find(option => option.id === selectedDuration)!;
    const modifications = MODIFICATIONS
      .filter(modification => selectedMods.has(modification.id))
      .map(modification => modification.label);
    const emailMoney = (value: number) => {
      const amount = Math.round(value * (currency === "CAD" ? cadRate : 1));
      return `${currency === "CAD" ? "CA$" : "$"}${amount.toLocaleString(currency === "CAD" ? "en-CA" : "en-US")} ${currency}`;
    };

    try {
      const response = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: `Built Box Containers — Formal Quote Request: ${container.label}`,
          name: field("name"),
          email: field("email"),
          phone: field("phone") || "Not provided",
          address: field("address") || "Not provided",
          container: container.label,
          color: colorLabel || "Not specified",
          configuration: configurationLabel || "Not specified",
          mode,
          mods: modifications.length ? modifications.join(", ") : "None",
          genset: genset.id !== "gs-none" ? genset.label : "None",
          total: emailMoney(estimate.total),
          base_price: emailMoney(estimate.base),
          delivery_fee: emailMoney(estimate.delivery),
          ...(estimate.monthly !== null
            ? {
                monthly: `${emailMoney(estimate.monthly)}/mo`,
                duration: duration.label,
              }
            : {}),
          delivery_state: selectedState || "Not specified",
          delivery_city: selectedCity.trim(),
          delivery_zip: zipCode.trim(),
          country: market === "CA" ? "Canada" : "United States",
          currency,
          notes: field("notes") || "None",
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setQuoteError(result.error ?? "Please try again or email us directly.");
        return;
      }
      setQuoteSubmitted(true);
    } catch {
      setQuoteError("Network error — please email info@builtboxcontainer.com.");
    } finally {
      setQuoteLoading(false);
    }
  };

  const SIZE_GROUPS = ["All", "10 ft", "20 ft", "30 ft", "40 ft"];

  const filteredContainers = sizeFilter === "All"
    ? CONTAINERS
    : CONTAINERS.filter(c => c.size.startsWith(sizeFilter));

  const toggleMod = (id: string) => {
    setSelectedMods(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const container  = CONTAINERS.find(c => c.id === selectedContainer)!;
  const colorOptions = COLOR_OPTIONS[container.id] ?? [];
  const colorLabel = colorOptions.find(color => color.id === selectedColor)?.label ?? "";
  const configurationOptions = CONFIGURATION_OPTIONS[container.id] ?? [];
  const configurationLabel = configurationOptions.find(configuration => configuration.id === selectedConfiguration)?.label ?? "";
  const delivery   = getDelivery(selectedState, market);
  const deliveryFee = DELIVERY_FEE(container.sizeGroup);

  const estimate = useMemo(() => {
    const fee        = DELIVERY_FEE(container.sizeGroup);
    const modsTotal  = MODIFICATIONS.filter(m => selectedMods.has(m.id)).reduce((sum, m) => sum + m.price, 0);
    const genset     = GENSET_ADDONS.find(g => g.id === selectedGenset)!;
    const gensetPrice = genset.price;
    const duration = RENTAL_DURATIONS.find(d => d.id === selectedDuration)!;
    const calculated = calculateQuoteEstimate({
      mode,
      buyPrice: container.buyPrice,
      rentPrice: container.rentPrice,
      deliveryFee: fee,
      modificationsTotal: modsTotal,
      gensetPrice,
      rentalMonths: duration.months,
      rentalDiscount: duration.discount,
    });

    if (mode === "purchase") {
      return { ...calculated, mods: calculated.modifications, gensetLabel: genset.label, label: "Estimated Purchase Price" };
    } else {
      return { ...calculated, mods: calculated.modifications, gensetLabel: genset.label, label: "Estimated Rental Total" };
    }
  }, [selectedContainer, mode, selectedDuration, selectedMods, selectedGenset]);

  return (
    <div className="bg-background min-h-screen pt-16">
      {/* Header */}
      <section className="border-b border-border bg-card py-16">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <p className="text-primary text-sm font-bold tracking-widest uppercase mb-3">Instant Estimate</p>
          <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-4">Quote Calculator</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Pick your container, add-ons, and delivery location — get a real all-in price in seconds.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-8 max-w-5xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* ── Left: Config ─────────────────────────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-10">

            {currentStep === 1 && (
              <>
            {/* Step 1: Container */}
            <div>
              <SectionHeader step={1} title="Select Your Container" subtitle="Choose the exact size and type you need." />
              <div className="flex gap-1 flex-wrap mb-4">
                {SIZE_GROUPS.map(g => (
                  <button
                    key={g}
                    data-testid={`size-group-${g.replace(/ /g, "-").toLowerCase()}`}
                    onClick={() => setSizeFilter(g)}
                    className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest transition-all ${
                      sizeFilter === g
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground border border-border hover:text-foreground"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {filteredContainers.map(c => (
                  <button
                    key={c.id}
                    data-testid={`container-option-${c.id}`}
                    onClick={() => {
                      setSelectedContainer(c.id);
                      setSelectedColor(COLOR_OPTIONS[c.id]?.[0]?.id ?? "");
                      setSelectedConfiguration(CONFIGURATION_OPTIONS[c.id]?.[0]?.id ?? "");
                    }}
                    className={`text-left px-4 py-4 border-2 transition-all flex items-center gap-4 ${
                      selectedContainer === c.id
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-muted-foreground"
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                      selectedContainer === c.id ? "border-primary bg-primary" : "border-muted-foreground"
                    }`}>
                      {selectedContainer === c.id && <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/20 text-primary px-2 py-0.5 flex-shrink-0">{c.size}</span>
                    <span className="font-bold text-sm uppercase tracking-wide flex-1">{c.label}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 flex-shrink-0 ${CONDITION_COLORS[c.condition]}`}>{c.condition}</span>
                    <span className="font-display font-bold text-foreground flex-shrink-0">
                      {mode === "purchase" ? formatMoney(c.buyPrice) : `${formatMoney(c.rentPrice)}/mo`}
                    </span>
                  </button>
                ))}
              </div>
              {colorOptions.length > 0 && (
                <div className="mt-5 border border-border bg-background/40 p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Choose a Color</p>
                  <div className="flex flex-wrap gap-3">
                    {colorOptions.map(color => (
                      <button
                        key={color.id}
                        type="button"
                        data-testid={`quote-color-option-${color.id}`}
                        aria-label={`Choose ${color.label}`}
                        aria-pressed={selectedColor === color.id}
                        onClick={() => setSelectedColor(color.id)}
                        className={`flex items-center gap-2 border-2 px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                          selectedColor === color.id
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-card text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <span
                          className="h-5 w-5 rounded-full border border-foreground/30 shadow-inner"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">Your color choice will be included with your formal quote request.</p>
                </div>
              )}
              {configurationOptions.length > 0 && (
                <div className="mt-5 border border-border bg-background/40 p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Choose a Configuration</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {configurationOptions.map(configuration => (
                      <button
                        key={configuration.id}
                        type="button"
                        data-testid={`quote-configuration-option-${configuration.id}`}
                        aria-label={`Choose ${configuration.label}`}
                        aria-pressed={selectedConfiguration === configuration.id}
                        onClick={() => setSelectedConfiguration(configuration.id)}
                        className={`border-2 px-3 py-3 text-left text-xs font-bold uppercase tracking-wider transition-all ${
                          selectedConfiguration === configuration.id
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-card text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {configuration.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">Your side-door layout will be included with your formal quote request.</p>
                </div>
              )}
            </div>

              </>
            )}

            {currentStep === 2 && (
              <>
            {/* Step 2: Purchase vs Rental */}
            <div>
              <SectionHeader step={2} title="Purchase or Rent" />
              <div className="grid grid-cols-2 gap-3">
                {(["purchase","rental"] as const).map(m => (
                  <button
                    key={m}
                    data-testid={`mode-${m}`}
                    onClick={() => setMode(m)}
                    className={`p-5 border-2 text-center font-display font-bold uppercase tracking-wider text-lg transition-all ${
                      mode === m
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border bg-card text-muted-foreground hover:border-muted-foreground"
                    }`}
                  >
                    {m === "purchase" ? "Buy It" : "Rent It"}
                  </button>
                ))}
              </div>
              {mode === "rental" && (
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-3">Rental Duration</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {RENTAL_DURATIONS.map(d => (
                      <button
                        key={d.id}
                        data-testid={`duration-${d.id}`}
                        onClick={() => setSelectedDuration(d.id)}
                        className={`py-3 px-2 border-2 text-center font-bold uppercase text-sm transition-all ${
                          selectedDuration === d.id
                            ? "border-primary bg-primary/5"
                            : "border-border bg-card hover:border-muted-foreground"
                        }`}
                      >
                        {d.label}
                        {d.discount > 0 && (
                          <span className="block text-[10px] font-semibold text-primary mt-0.5 tracking-wider">Save {d.discount * 100}%</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

              </>
            )}

            {currentStep === 2 && (
              <>
              </>
            )}

            {currentStep === 3 && (
              <>
            {/* Step 3: Modifications */}
            <div>
              <SectionHeader step={3} title="Container Modifications" subtitle="Would you like any modifications made to this container?" />
              <div className="grid grid-cols-2 gap-3">
                <button type="button" data-testid="modifications-yes" aria-pressed={wantsModifications === true}
                  onClick={() => setWantsModifications(true)}
                  className={`p-5 border-2 text-center font-display font-bold uppercase tracking-wider transition-all ${wantsModifications === true ? "border-primary bg-primary/10" : "border-border bg-card hover:border-muted-foreground"}`}>Yes</button>
                <button type="button" data-testid="modifications-no" aria-pressed={wantsModifications === false}
                  onClick={() => { setWantsModifications(false); setSelectedMods(new Set()); }}
                  className={`p-5 border-2 text-center font-display font-bold uppercase tracking-wider transition-all ${wantsModifications === false ? "border-primary bg-primary/10" : "border-border bg-card hover:border-muted-foreground"}`}>No</button>
              </div>
              {wantsModifications === true && (
                <div className="mt-6">
                  <p className="text-sm font-bold uppercase tracking-wider mb-3">Choose the modifications you need</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {MODIFICATIONS.map(mod => (
                      <button key={mod.id} type="button" data-testid={`mod-${mod.id}`} onClick={() => toggleMod(mod.id)}
                        aria-pressed={selectedMods.has(mod.id)}
                        className={`text-left p-4 border-2 transition-all flex items-start gap-3 ${selectedMods.has(mod.id) ? "border-primary bg-primary/5" : "border-border bg-card hover:border-muted-foreground"}`}>
                        <div className={`mt-0.5 w-5 h-5 flex-shrink-0 border-2 flex items-center justify-center ${selectedMods.has(mod.id) ? "border-primary bg-primary" : "border-muted-foreground"}`}>
                          {selectedMods.has(mod.id) && <Check className="h-3 w-3 text-primary-foreground" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-bold text-sm uppercase tracking-wide">{mod.label}</span>
                            <span className="text-primary font-bold text-sm flex-shrink-0">+{formatMoney(mod.price)}</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">{mod.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
              </>
            )}

            {currentStep === 4 && (
              <>
            {/* Step 4: Genset */}
            <div>
              <SectionHeader step={4} title="Undermount Genset" subtitle="Would you like a genset added to this container?" />
              <div className="grid grid-cols-2 gap-3">
                <button type="button" data-testid="genset-yes" aria-pressed={wantsGenset === true}
                  onClick={() => setWantsGenset(true)}
                  className={`p-5 border-2 text-center font-display font-bold uppercase tracking-wider transition-all ${wantsGenset === true ? "border-primary bg-primary/10" : "border-border bg-card hover:border-muted-foreground"}`}>Yes</button>
                <button type="button" data-testid="genset-no" aria-pressed={wantsGenset === false}
                  onClick={() => { setWantsGenset(false); setSelectedGenset("gs-none"); }}
                  className={`p-5 border-2 text-center font-display font-bold uppercase tracking-wider transition-all ${wantsGenset === false ? "border-primary bg-primary/10" : "border-border bg-card hover:border-muted-foreground"}`}>No</button>
              </div>
              {wantsGenset === true && (
                <div className="mt-6">
                  <p className="text-sm font-bold uppercase tracking-wider mb-3">Choose your genset</p>
                  <div className="flex flex-col gap-2">
                    {GENSET_ADDONS.filter(g => g.id !== "gs-none").map(g => (
                      <button key={g.id} type="button" data-testid={`genset-option-${g.id}`} onClick={() => setSelectedGenset(g.id)}
                        aria-pressed={selectedGenset === g.id}
                        className={`text-left px-4 py-4 border-2 transition-all flex items-center gap-4 ${selectedGenset === g.id ? "border-primary bg-primary/5" : "border-border bg-card hover:border-muted-foreground"}`}>
                        <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${selectedGenset === g.id ? "border-primary bg-primary" : "border-muted-foreground"}`}>
                          {selectedGenset === g.id && <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />}
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wide flex-1">{g.label}</span>
                        <span className="font-display font-bold flex-shrink-0 text-foreground">+{formatMoney(g.price)}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    <Link href="/gensets" className="text-primary underline underline-offset-2">Browse all 11 genset models</Link> — including hybrid ReeGen units.
                  </p>
                </div>
              )}
            </div>
              </>
            )}

            {currentStep < 5 && (
              <div className="flex items-center justify-between gap-3 border-t border-border pt-6">
                <button
                  type="button"
                  onClick={() => setCurrentStep((currentStep - 1) as 1 | 2 | 3 | 4)}
                  disabled={currentStep === 1}
                  className="h-11 px-5 border border-border text-sm font-bold uppercase tracking-wider hover:bg-card disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Back
                </button>
                <button
                  type="button"
                  data-testid="quote-continue"
                  onClick={() => {
                    if (currentStep === 1) setCurrentStep(2);
                    else if (currentStep === 2) setCurrentStep(3);
                    else if (currentStep === 3) setCurrentStep(4);
                    else setCurrentStep(5);
                  }}
                  disabled={(currentStep === 3 && wantsModifications === null) || (currentStep === 4 && (wantsGenset === null || (wantsGenset && selectedGenset === "gs-none")))}
                  className="h-11 px-7 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
                >
                  Continue
                </button>
              </div>
            )}

                {currentStep < 5 ? (
                  <div className="border-t border-border pt-5 text-sm text-muted-foreground">
                    Complete the selections on this screen, then click <strong className="text-foreground">Continue</strong> to move through your quote.
                  </div>
                ) : (
                  <>
                    <div className="w-full max-w-2xl mx-auto">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(4)}
                      className="mb-4 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                    >
                      ← Back to options
                    </button>
                {quoteSubmitted ? (
                  <div role="status" className="mt-6 border-t border-border pt-6 text-center">
                    <div className="w-12 h-12 bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <Check className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="font-display font-bold uppercase text-lg mb-2">Quote Request Sent</h2>
                    <p className="text-sm text-muted-foreground mb-5">
                      A specialist will reach out within 24 hours with your formal quote.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuoteSubmitted(false);
                        setQuoteError("");
                      }}
                      className="w-full h-10 border border-border text-sm font-bold uppercase tracking-wider hover:bg-background transition-colors"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form data-testid="formal-quote-form" onSubmit={handleFormalQuoteSubmit} className="space-y-4">
                    <div className="border-t border-border pt-5 space-y-3">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Your Details</p>

                      <div className="space-y-1.5">
                        <label htmlFor="quote-name" className="block text-sm font-semibold">Full Name *</label>
                        <input
                          id="quote-name"
                          name="name"
                          required
                          maxLength={200}
                          autoComplete="name"
                          placeholder="Jane Smith"
                          className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="quote-email" className="block text-sm font-semibold">Email Address *</label>
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          required
                          maxLength={254}
                          autoComplete="email"
                          placeholder="jane@company.com"
                          className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="quote-phone" className="block text-sm font-semibold">Phone Number</label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          maxLength={50}
                          autoComplete="tel"
                          placeholder="+1 (555) 000-0000"
                          className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="quote-address" className="block text-sm font-semibold">Delivery Address</label>
                        <input
                          id="quote-address"
                          name="address"
                          autoComplete="street-address"
                          maxLength={500}
                          placeholder={market === "CA" ? "123 Main St, City, Province" : "123 Main St, City, State"}
                          className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary"
                        />
                        <p className="text-[10px] text-muted-foreground">Full address helps us prepare an accurate delivery quote.</p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-5 space-y-3">
                      <div>
                        <span className="inline-block bg-primary text-primary-foreground text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 mb-2">
                          Step 5
                        </span>
                        <h2 className="font-display font-bold uppercase tracking-tight">Delivery Location</h2>
                        <p className="text-xs text-muted-foreground mt-1">We'll estimate your delivery timeline from the nearest depot.</p>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="delivery-state" className="block text-sm font-semibold">{market === "CA" ? "Province / Territory" : "State"}</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                          <select
                            id="delivery-state"
                            name="deliveryState"
                            data-testid="state-select"
                            value={selectedState}
                            onChange={event => setSelectedState(event.target.value)}
                            className="w-full h-10 pl-9 pr-3 bg-background border border-border text-sm font-semibold appearance-none focus:outline-none focus:border-primary text-foreground"
                          >
                            <option value="">Select {market === "CA" ? "province" : "state"}…</option>
                            {(market === "CA" ? CANADIAN_PROVINCES : US_STATES).map(([code, name]) => (
                              <option key={code} value={code}>{name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="delivery-city" className="block text-sm font-semibold">Delivery City *</label>
                        <input
                          id="delivery-city"
                          name="deliveryCity"
                          data-testid="city-input"
                          type="text"
                          autoComplete="address-level2"
                          required
                          value={selectedCity}
                          onChange={event => {
                            setSelectedCity(event.target.value);
                            if (event.target.value.trim() && zipCode.trim()) setDeliveryLocationError("");
                          }}
                          placeholder="Enter your city"
                          aria-invalid={Boolean(deliveryLocationError && !selectedCity.trim())}
                          className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="delivery-zip" className="block text-sm font-semibold">
                          {market === "CA" ? "Postal Code" : "ZIP Code"} *
                        </label>
                        <input
                          id="delivery-zip"
                          name="deliveryZip"
                          data-testid="zip-input"
                          type="text"
                          inputMode={market === "CA" ? "text" : "numeric"}
                          maxLength={market === "CA" ? 7 : 5}
                          autoComplete="postal-code"
                          required
                          placeholder={market === "CA" ? "e.g. M5V 2T6" : "e.g. 90210"}
                          value={zipCode}
                          onChange={event => {
                            const value = market === "CA"
                              ? event.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, "").slice(0, 7)
                              : event.target.value.replace(/\D/g, "").slice(0, 5);
                            setZipCode(value);
                            if (selectedCity.trim() && value.trim()) setDeliveryLocationError("");
                          }}
                          aria-invalid={Boolean(deliveryLocationError && !zipCode.trim())}
                          className="w-full h-10 px-3 bg-background border border-border text-sm focus:outline-none focus:border-primary"
                        />
                      </div>

                      {deliveryLocationError && (
                        <p role="alert" className="text-xs text-destructive">{deliveryLocationError}</p>
                      )}

                      <div className={`border border-border p-3 flex items-start gap-3 ${
                        selectedState ? "bg-background" : "bg-background/60"
                      }`}>
                        <Truck className={`h-4 w-4 flex-shrink-0 mt-0.5 ${selectedState ? delivery.color : "text-muted-foreground"}`} />
                        <div className="min-w-0">
                          <p className={`text-xs font-bold uppercase tracking-wide ${selectedState ? delivery.color : "text-muted-foreground"}`}>
                            {selectedState ? delivery.days : market === "CA" ? "7 – 14 business days" : "3 – 5 business days"}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-1">
                            {selectedState ? delivery.label : `Select a ${market === "CA" ? "province" : "state"} to see your estimated delivery window`}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-2">
                            Delivery fee included: <span className="font-bold text-primary">{formatMoney(deliveryFee)} {currency}</span>
                          </p>
                        </div>
                      </div>
                      <p className="text-[10px] text-muted-foreground">Minimum lead time is 3 business days. Remote locations may require additional scheduling.</p>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="quote-notes" className="block text-sm font-semibold">
                        Additional Notes <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      <textarea
                        id="quote-notes"
                        name="notes"
                        rows={3}
                        maxLength={500}
                        placeholder="Site access notes, preferred delivery window, questions..."
                        className="w-full px-3 py-2 bg-background border border-border text-sm focus:outline-none focus:border-primary resize-y"
                      />
                    </div>

                    {quoteError && <p role="alert" className="text-sm text-destructive">{quoteError}</p>}

                    <button
                      type="submit"
                      data-testid="cta-get-formal-quote"
                      disabled={quoteLoading}
                      className="flex w-full h-12 items-center justify-center gap-2 bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:bg-primary/90 transition-all text-sm disabled:opacity-60"
                    >
                      {quoteLoading ? "Sending…" : <>Send My Quote Request <Send className="h-4 w-4" /></>}
                    </button>

                    <div className="pt-3 border-t border-border space-y-1.5">
                      {["No commitment required", "Response within 24 hours", "Nationwide delivery available"].map(text => (
                        <div key={text} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Check className="h-3 w-3 text-primary flex-shrink-0" /> {text}
                        </div>
                      ))}
                    </div>
                  </form>
                )}
                    </div>
                  </>
                )}
          </div>

          {/* ── Right: Sticky Quote Request Panel ────────────────────────── */}
          <div className="lg:sticky lg:top-24">
            <div className="border-2 border-border bg-card overflow-hidden">
              <div className="bg-primary px-6 py-4">
                <p className="text-primary-foreground text-xs font-bold tracking-widest uppercase">{estimate.label}</p>
              </div>

              <div className="p-6">
                <div className="mb-5 pb-5 border-b border-border">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Selected</p>
                  <p className="font-display font-bold uppercase text-sm leading-tight">{container.label}</p>
                  {colorLabel && (
                    <p className="text-xs text-primary font-semibold uppercase tracking-wider mt-1">Color: {colorLabel}</p>
                  )}
                  {configurationLabel && (
                    <p className="text-xs text-primary font-semibold uppercase tracking-wider mt-1">Configuration: {configurationLabel}</p>
                  )}
                  <div className="flex gap-2 mt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/20 text-primary px-2 py-0.5">{container.size}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 ${CONDITION_COLORS[container.condition]}`}>{container.condition}</span>
                  </div>
                </div>

                <div className="mb-2">
                  <p className="text-5xl font-display font-bold text-foreground">{formatMoney(estimate.total)}</p>
                  {estimate.monthly !== null && (
                    <p className="text-muted-foreground text-sm mt-1">{formatMoney(estimate.monthly)}/mo × {estimate.months} mo + {formatMoney(estimate.delivery)} delivery</p>
                  )}
                </div>
                <p className="text-xs text-primary font-semibold mb-6">Includes {formatMoney(estimate.delivery)} delivery fee · {currency}</p>

                <button
                  type="button"
                  data-testid="toggle-breakdown"
                  onClick={() => setShowBreakdown(v => !v)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 font-semibold uppercase tracking-wider"
                >
                  {showBreakdown ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  Price Breakdown
                </button>

                {showBreakdown && (
                  <div className="mb-6 border border-border divide-y divide-border text-sm">
                    <div className="flex justify-between px-4 py-2.5">
                      <span className="text-muted-foreground">{mode === "purchase" ? "Container" : "Monthly rent"}</span>
                      <span className="font-bold">{formatMoney(estimate.base)}</span>
                    </div>
                    {[...selectedMods].map(id => {
                      const mod = MODIFICATIONS.find(item => item.id === id)!;
                      const displayPrice = mode === "rental" ? Math.round(mod.price * 0.08) : mod.price;
                      return (
                        <div key={id} className="flex justify-between px-4 py-2.5">
                          <span className="text-muted-foreground">{mod.label}</span>
                          <span className="font-bold text-primary">+{formatMoney(displayPrice)}</span>
                        </div>
                      );
                    })}
                    {estimate.genset > 0 && (
                      <div className="flex justify-between px-4 py-2.5">
                        <span className="text-muted-foreground flex items-center gap-1.5">
                          <Zap className="h-3 w-3 text-primary" /> Genset
                        </span>
                        <span className="font-bold text-primary">+{formatMoney(estimate.genset)}</span>
                      </div>
                    )}
                    {mode === "rental" && (
                      <div className="flex justify-between px-4 py-2.5 bg-primary/5">
                        <span className="text-muted-foreground">Monthly total</span>
                        <span className="font-bold">{formatMoney(estimate.monthly!)}</span>
                      </div>
                    )}
                    <div className="flex justify-between px-4 py-2.5">
                      <span className="text-muted-foreground flex items-center gap-1.5">
                        <Truck className="h-3 w-3" /> Delivery fee
                      </span>
                      <span className="font-bold">{formatMoney(estimate.delivery)}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2.5 font-bold bg-card">
                      <span>All-in total</span>
                      <span>{formatMoney(estimate.total)}</span>
                    </div>
                  </div>
                )}


              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating inquiry widget */}
      <InquiryWidget
        containerLabel={container.label}
        colorLabel={colorLabel || configurationLabel}
        totalPrice={estimate.total}
        deliveryCity={selectedCity}
        deliveryState={selectedState}
        deliveryZip={zipCode}
        mode={mode}
      />
    </div>
  );
}
