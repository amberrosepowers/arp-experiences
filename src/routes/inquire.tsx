import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { PageHeader, Section } from "@/components/page-shell";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { submitInquiry } from "@/lib/inquiries.functions";

const processImage = "/photos/restaurant-deck-golden-hour.jpg";
const sprayImage = "/photos/wave-rocks-loungers.jpg";
const faqImage = "/photos/coast-boardwalk-sunset.jpg";

// Older links used these names; map them to the options the forms offer today.
const renamedTypes: Record<string, string> = {
  "Group Booking": "Group Travel & Retreats",
  "Group Travel": "Group Travel & Retreats",
  "Hotel Bookings": "Hotel Booking",
  "Hotel Only Booking": "Hotel Booking",
  "Itinerary Planning": "Bespoke Itinerary Planning",
  Experiences: "Signature Experiences",
  Villa: "Villas",
  "Yacht Charter": "Yacht Charters",
  Cruise: "Cruises",
  "A La Carte Service": "Something Else",
};

export const Route = createFileRoute("/inquire")({
  validateSearch: (search: Record<string, unknown>): { type?: string | undefined } => ({
    type:
      typeof search["type"] === "string"
        ? (renamedTypes[search["type"]] ?? search["type"])
        : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Inquiry — ARP Experiences" },
      {
        name: "description",
        content:
          "Begin an inquiry with ARP Experiences, and we will personally follow up to set up your complimentary consultation call.",
      },
      { property: "og:title", content: "Inquiry — ARP Experiences" },
      {
        property: "og:description",
        content: "Tell us about the person, the purpose, and the occasion.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://www.arpexperiences.com/photos/inquire-st-tropez-alley.jpg",
      },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "2133" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://www.arpexperiences.com/photos/inquire-st-tropez-alley.jpg",
      },
    ],
  }),
  component: Inquire,
});

const fieldClass =
  "mt-3 w-full border-b border-border bg-transparent pb-3 text-base font-light outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-highlight";

const labelClass = "eyebrow block";

const process = [
  {
    n: "01",
    title: "Inquire",
    body: "Complete our inquiry form and schedule your complimentary consultation — by phone or video, whichever feels most natural.",
  },
  {
    n: "02",
    title: "Connect",
    body: "We'll get to know each other, talk through your vision, and determine how ARP Experiences can best support your trip.",
  },
  {
    n: "03",
    title: "Formalize",
    body: "Hotel and cruise bookings are always complimentary. For villas, charters, flights, itineraries, and group travel, any planning fees are discussed during your consultation, and everything is agreed before work begins.",
  },
  {
    n: "04",
    title: "Propose",
    body: "Hotel, villa, cruise, and charter recommendations are typically delivered within a week or less. Custom itinerary and group proposals are typically delivered within two weeks, depending on complexity.",
  },
  {
    n: "05",
    title: "Refine & Confirm",
    body: "We'll walk through the details together, refine as needed, and bring everything into place.",
  },
  {
    n: "06",
    title: "Arrive with Everything in Place",
    body: "Prior to departure, you'll receive your digital itinerary with confirmations, essential documents, and everything you need for what's ahead.",
  },
  {
    n: "07",
    title: "Return & Debrief",
    body: "After you return, we'll reach out to hear how it went. Your feedback becomes part of the relationship, helping every trip that follows feel more personal than the last.",
  },
];

const faqs = [
  {
    q: "Why are hotel and cruise bookings complimentary?",
    a: "Hotels, cruise lines, and our other preferred hospitality partners compensate us when we arrange eligible bookings through our professional relationships. This allows us to provide hotel and cruise bookings at no additional cost to you, whether we reserve your stay for you or you book through our client portal, while still offering personal planning, communication with the property or cruise line, and ongoing support.",
  },
  {
    q: "Is there a fee for itinerary planning?",
    a: "It depends on the trip. An itinerary involves far more than reservations, from research and creative direction to supplier communication, revisions, and support while you're away. Where a planning fee applies, it lets us recommend the right places even when they don't pay a commission. Planning fees, if any, are discussed during your consultation, before any work begins.",
  },
  {
    q: "Why don't you publish set fees?",
    a: "Because no two trips ask for the same thing. Hotel and cruise bookings are always complimentary. For villas, charters, flights, itineraries, and group travel, we would rather understand what you have in mind first, so planning fees, if any, are discussed during your consultation. Anything agreed is outlined in one clear quote for your approval before work begins.",
  },
  {
    q: "I already booked my hotel directly. Can we still work together?",
    a: "Potentially. If your reservation is eligible, we may be able to add ARP Experiences as agent on record for the booking and provide support before and during your stay. Preferred partner benefits generally need to be arranged before arrival, so the sooner you reach out, the more we may be able to do.",
  },
  {
    q: "Can I earn hotel loyalty points or cruise loyalty benefits when booking through you?",
    a: "Yes. Loyalty program eligibility depends on the hotel brand, property, cruise line, rate, booking method, and program terms. We're happy to add your membership details and confirm what applies to your reservation.",
  },
  {
    q: "If I already have a credit card that offers travel benefits, is it the same thing?",
    a: "No. Credit card benefits are tied to the card and its third-party booking channel. Our preferred partner benefits come through our direct relationships with hotels, villas, cruise lines, and hospitality partners. We also communicate with the property or cruise line about your preferences, arrival, and stay. ARP Experiences is your direct line of communication to your trip.",
  },
  {
    q: "Can I use credit card points toward a hotel, villa, or cruise booking?",
    a: "No. We are not able to utilize your points when booking directly with our preferred partners.",
  },
  {
    q: "Can I work with ARP Experiences for a short weekend away?",
    a: "Absolutely. We work with travelers planning everything from a single hotel stay to a longer, more layered trip. For itinerary planning, the scope, and any planning fee, will depend on the destination, length, complexity, and level of support required.",
  },
  {
    q: "Do you work with Airbnb or VRBO?",
    a: "No. We generally focus on hotels, villas, private residences, resorts, cruise lines, and other hospitality partners with whom we can provide a high level of service and support. We do have access to book apartments and homes in select locations through our preferred partners, so please inquire if interested.",
  },
];

const finePrint = [
  {
    name: "agreeFees",
    description:
      "Hotel and cruise bookings are always complimentary, whether we book for you or you reserve through our client portal. For villas, charters, flights, itineraries, and group travel, planning fees, if any, are discussed during your consultation. A $50 per person ticketing fee applies to flight bookings. Whatever you choose, you'll receive one clear quote to approve before any work begins.",
    agreement: "Yes, I agree to pay any planning fees if applicable to my chosen services.",
  },
  {
    name: "agreePricing",
    description:
      "Some itinerary proposals come from local partners as one bundled rate, which protects their confidential, contracted rates with local vendors.",
    agreement:
      "Yes, I understand my proposal may come as one packaged rate and itemized pricing may not be available.",
  },
  {
    name: "agreePassport",
    description:
      "I understand that for international travel, my passport must be valid for six months beyond my return date to the US.",
    agreement: "Yes, I understand and agree.",
  },
  {
    name: "agreeComm",
    description:
      "While planning, we'll stay in touch by email and scheduled calls rather than text, so nothing important is overlooked. Before you depart, we'll share local contacts for after-hours help, and calls and texts are always open for emergencies while you travel.",
    agreement: "Yes, I understand and agree.",
  },
  {
    name: "optInEmail",
    description:
      "From time to time, we'd love to share travel inspiration, hotel finds, and updates from ARP Experiences. This is completely optional and separate from your inquiry.",
    agreement: "Yes, I'd like to receive occasional email updates from ARP Experiences.",
    optional: true,
  },
];

const emailOptIn = finePrint.find((item) => item.name === "optInEmail")!;

function EmailOptIn() {
  return (
    <div className="text-xs font-light leading-relaxed text-muted-foreground">
      <p>{emailOptIn.description}</p>
      <label className="mt-3 flex items-center gap-3">
        <Checkbox name={emailOptIn.name} />
        <strong className="text-foreground">{emailOptIn.agreement}</strong>
      </label>
    </div>
  );
}

function FinePrintSection() {
  return (
    <div className="space-y-8 pt-10">
      <p className="font-display text-2xl text-highlight">Let's Review the Fine Print</p>
      {finePrint
        .filter((item) => !item.optional)
        .map((item) => (
          <p key={item.name} className="text-xs font-light leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        ))}
      <label className="flex items-center gap-3 text-xs font-light text-muted-foreground">
        <Checkbox name="agreeTerms" required />
        <strong className="text-foreground">Yes, I&apos;ve read and agree to the above.</strong>
      </label>
      <EmailOptIn />
    </div>
  );
}

function Inquire() {
  const { type: prefillType } = Route.useSearch();
  const send = useServerFn(submitInquiry);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmitQuick(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      await send({
        data: {
          name: [data.get("firstName"), data.get("lastName")]
            .map((part) => String(part ?? "").trim())
            .filter(Boolean)
            .join(" "),
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          experience_type: String(data.get("type") ?? ""),
          dates: String(data.get("dates") ?? ""),
          destination: String(data.get("destination") ?? ""),
          travelers: String(data.get("travelers") ?? ""),
          details: String(data.get("details") ?? ""),
          referral_source: String(data.get("referral") ?? ""),
          form_type: "quick",
          intake_details: {
            totalBudget: String(data.get("budget") ?? ""),
            celebration: String(data.get("celebration") ?? ""),
            agreedPlanningFees: data.get("agreeTerms") === "on",
            agreedPackagedPricing: data.get("agreeTerms") === "on",
            agreedCommunication: data.get("agreeTerms") === "on",
            agreedPassportValidity: data.get("agreeTerms") === "on",
            emailOptIn: data.get("optInEmail") === "on",
          },
        },
      });
      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please try again or email hello@arpexperiences.com.",
      );
    }
  }

  return (
    <>
      <PageHeader
        centered
        eyebrow="Inquiry"
        title="Let's start planning."
        intro="Please fill out the inquiry form, and we will personally follow up to set up your complimentary consultation call."
      />

      <Section className="!pt-0">
        <div className="mx-auto max-w-3xl">
          <div>
            <div>
              <form onSubmit={onSubmitQuick} className="space-y-10">
                <div className="text-center">
                  <p className="font-display text-2xl text-highlight">Client Intake</p>
                  <p className="mt-2 text-xs font-light text-muted-foreground">* Required</p>
                </div>
                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="firstName">
                      First name *
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      required
                      maxLength={50}
                      autoComplete="given-name"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="lastName">
                      Last name *
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      required
                      maxLength={50}
                      autoComplete="family-name"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="email">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={255}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="phone">
                      Phone *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      maxLength={50}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <div>
                    <label className={labelClass} htmlFor="type">
                      Type of experience *
                    </label>
                    <select
                      id="type"
                      name="type"
                      required
                      defaultValue={prefillType}
                      className={fieldClass}
                    >
                      <option>Hotel Booking</option>
                      <option>Bespoke Itinerary Planning</option>
                      <option>Group Travel &amp; Retreats</option>
                      <option>Villas</option>
                      <option>Yacht Charters</option>
                      <option>Private Aviation</option>
                      <option>Cruises</option>
                      <option>Flights</option>
                      <option>Signature Experiences</option>
                      <option>Something Else</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="destination">
                      Destination(s) *
                    </label>
                    <input
                      id="destination"
                      name="destination"
                      required
                      maxLength={200}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="dates">
                      Travel dates *
                    </label>
                    <input
                      id="dates"
                      name="dates"
                      required
                      maxLength={200}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="travelers">
                      Number of travelers *
                    </label>
                    <input
                      id="travelers"
                      name="travelers"
                      required
                      maxLength={50}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="budget">
                      Approximate budget *
                    </label>
                    <input
                      id="budget"
                      name="budget"
                      required
                      maxLength={200}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="celebration">
                    Are you celebrating anything special? *
                  </label>
                  <input
                    id="celebration"
                    name="celebration"
                    required
                    maxLength={200}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="details">
                    Tell us about the trip you have in mind *
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    required
                    rows={1}
                    maxLength={2000}
                    className={`${fieldClass} field-sizing-content resize-none`}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="referral">
                    Who can we thank for referring you? *
                  </label>
                  <input
                    id="referral"
                    name="referral"
                    required
                    maxLength={200}
                    className={fieldClass}
                  />
                </div>

                <FinePrintSection />

                <button type="submit" className="btn-arp" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send inquiry"}
                </button>

                {status === "sent" && (
                  <p aria-live="polite" className="text-sm font-light text-muted-foreground">
                    Thank you — your inquiry has been received. We'll follow up with you shortly.
                  </p>
                )}
                {status === "error" && (
                  <p aria-live="polite" className="text-sm font-light text-highlight">
                    {error}
                  </p>
                )}
              </form>
            </div>
          </div>

        </div>
      </Section>

      <Section className="!pt-0">
        <img
          src={sprayImage}
          alt="A wave breaking over dark rocks beside a terrace of white sun loungers"
          loading="lazy"
          width={1600}
          height={2133}
          className="aspect-[4/5] w-full object-cover object-[center_72%] md:aspect-[3/2]"
        />
      </Section>

      <Section className="!pt-0">
        <div className="border-t border-border pt-16">
          <p className="eyebrow text-center">Our Process</p>
          <div className="mt-14 grid gap-14 md:grid-cols-[1fr_1.2fr] md:items-start">
            <img
              src={processImage}
              alt="Open-air restaurant with woven lamps and long wooden tables in golden light"
              loading="lazy"
              width={900}
              height={1125}
              className="order-2 aspect-[4/5] w-full object-cover md:order-1"
            />
            <div className="order-1 space-y-10 md:order-2">
              {process.map((p) => (
                <div key={p.title} className="flex gap-6 border-t border-border pt-6">
                  <p className="font-display text-2xl text-mist">{p.n}</p>
                  <div>
                    <h3 className="text-xl">{p.title}</h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="!pt-0 !pb-12 md:!pb-16">
        <div className="grid gap-14 border-t border-border pt-16 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-6 text-4xl md:text-5xl">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="mt-10 w-full">
              {faqs.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="border-border py-2">
                  <AccordionTrigger className="font-display text-xl font-normal normal-case tracking-normal hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm font-light leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <img
            src={faqImage}
            alt="Wooden boardwalk leading over the sand to the Atlantic at sunset"
            loading="lazy"
            width={900}
            height={1125}
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </Section>
    </>
  );
}
