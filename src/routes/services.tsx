import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section } from "@/components/page-shell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — ARP Experiences" },
      {
        name: "description",
        content:
          "Hotel bookings, villas, charters, cruises and flights, itinerary planning, and group travel from ARP Experiences. Hotel and cruise bookings are always complimentary.",
      },
      { property: "og:title", content: "Services — ARP Experiences" },
      {
        property: "og:description",
        content:
          "Hotel bookings, villas, charters, cruises and flights, itinerary planning, and group travel.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://www.arpexperiences.com/photos/alluz-golden-french-doors.jpg",
      },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "2133" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://www.arpexperiences.com/photos/alluz-golden-french-doors.jpg",
      },
    ],
  }),
  component: Services,
});

type Block = {
  title: string;
  num: string;
  lede: string;
  bestFor?: string;
  paragraphs?: string[];
  quote?: string;
  paragraphs2?: string[];
  items?: string[];
  investment?: string;
  investmentNote?: string;
  pricingNote?: string;
  feeTiers?: Array<{ label: string; investment: string; description: string }>;
  finenote?: string | string[];
  inquireType?: string;
  inquireLabel?: string;
  externalLink?: string;
  externalLinkLabel?: string;
};

type Offering = {
  slug: string;
  img?: string;
  imgAlt?: string;
  blocks: Block[];
};

const offerings: Offering[] = [
  {
    slug: "hotel-bookings",
    img: "/photos/offering-hotel-seafront-room.jpg",
    imgAlt: "Elegant seafront hotel room with arched balcony doors",
    blocks: [
      {
        title: "Hotel Booking",
        num: "I",
        inquireType: "Hotel Booking",
        inquireLabel: "Inquire about Hotel Booking",
        lede: "A more personal layer to hotel bookings — whether you know exactly where you want to stay, or you're looking for us to uncover the right place.",
        paragraphs: [
          "We connect directly with the property before you arrive, sharing who you are, what matters to you, and how you'd like the stay to feel — so the right people know you're coming. Because the experience isn't simply what comes with the room. It's how you're welcomed into it.",
          "Registered clients can also book select preferred partner hotels on their own time through our client portal. Once reserved, your stay is still personally serviced by ARP Experiences — we'll connect with the property ahead of your arrival, arrange your preferred partner amenities, note your preferences, and advocate for upgrades.",
          "Through our preferred partner relationships, hotel bookings come with benefits and privileges that may not be available through direct bookings, credit card portals, or other booking platforms:",
        ],
        items: [
          "Daily breakfast for up to two guests per room",
          "Room or suite upgrade, subject to availability",
          "Early check-in and late check-out, subject to availability",
          "Hotel or resort credit",
          "Exclusive welcome amenities",
          "Additional benefits based on the property and partner program",
        ],
        investment: "Always complimentary",
        pricingNote:
          "Share your travel dates and destination, and we'll send a curated selection of hotel options.",
        externalLink: "https://trips.foratravel.com/arp-experiences/book",
        externalLinkLabel: "Client Booking Portal",
      },
    ],
  },
  {
    slug: "itinerary-planning",
    img: "/photos/comporta-beamed-suite.jpg",
    imgAlt: "Suite with a vaulted beamed ceiling opening onto a sunlit terrace",
    blocks: [
      {
        title: "Bespoke Itinerary Planning",
        num: "III",
        inquireType: "Bespoke Itinerary Planning",
        inquireLabel: "Inquire about Bespoke Itinerary Planning",
        lede: "Every detail of your travel, planned strategically and intentionally around you — from where you stay to where you dine.",
        paragraphs: [
          "From accommodations, tours, and transportation to the experiences you'd like woven in, we design your itinerary around your preferences and how you want your trip to feel.",
        ],
        items: [
          "Consultation call to discuss your travel details, style and goals for this trip",
          "Research & selection of accommodations tailored to your preferences and travel style",
          "VIP hotel booking perks where applicable",
          "Booking and management of tours, activities, and immersive experiences",
          "Ground transportation — private transfers, drivers, trains, ferries, and rental vehicles",
          "Introductions to the hotel concierge for dining and spa",
          "A beautifully organized digital itinerary with confirmations and essential travel documents",
          "Breakdown of entry requirements",
          "Access to our trusted local partners throughout your time away",
          "Special requests and personal touches arranged throughout your stay",
          "Pre-trip call a week before departure",
          "Post-trip call to gather feedback & refine future travel experiences",
        ],
        investment: "Planning fees, if any, are discussed during your consultation",
        feeTiers: [
          {
            label: "Optional Concierge Planning",
            investment: "Added to your quote upon request",
            description:
              "Dining, spa, golf, and wellness reservations arranged around your itinerary.",
          },
        ],
        finenote:
          "Everything you choose is outlined in one quote for your approval before work begins.",
      },
    ],
  },
  {
    slug: "group-travel",
    img: "/photos/beach-restaurant-sunset.jpg",
    imgAlt: "Beach restaurant with long tables and a sunset over the ocean",
    blocks: [
      {
        title: "Group Travel & Retreats",
        num: "V",
        inquireType: "Group Travel & Retreats",
        inquireLabel: "Inquire about Group Travel & Retreats",
        lede: "Some of the most meaningful travel happens together — and it starts with the right location and logistics.",
        paragraphs: [
          "ARP Experiences sources locations and negotiates group rates, room blocks, amenities, upgrades, and concessions with hotels, resorts, cruise lines, and hospitality partners on your behalf — from wedding room blocks to corporate group stays, incentive trips, retreats, and milestone celebrations.",
        ],
        items: [
          "Hotel & venue sourcing",
          "Room category and rate negotiations",
          "Meeting space and F&B minimum negotiation",
          "Corporate and executive retreats",
          "Leadership gatherings and off-sites",
          "Incentive trips and client-hosting experiences",
          "Wedding blocks",
          "Wellness retreats",
          "Multigenerational travel",
          "Milestone celebrations",
          "Group cruises and sailing experiences",
        ],
        feeTiers: [
          {
            label: "Group Room Blocks",
            investment: "Complimentary",
            description:
              "If you already know where you'd like your group to stay and only need us to arrange the room block and bookings, there is no planning fee.",
          },
          {
            label: "Group Sourcing & Proposal Development",
            investment: "Discussed during your consultation",
            description:
              "If you'd like us to research properties, identify the right fit, negotiate group rates and concessions, meeting space and F&B minimums, and request and evaluate proposals on your behalf, any planning fees reflect the scope of your group's requirements and are discussed during an initial consultation, before work begins.",
          },
          {
            label: "Additional Group Planning",
            investment: "Fees vary by scope",
            description:
              "For management of on-site logistics, off-site activities, dining, transportation, or other event and gathering needs, additional planning fees apply based on the scope and complexity of the engagement.",
          },
        ],
      },
    ],
  },
  {
    slug: "villas-charters-cruises",
    img: "/photos/service-travel-malta.jpg",
    imgAlt: "Stone archway framing a yacht in a Malta harbor",
    blocks: [
      {
        title: "Villas, Charters, Cruises & Flights",
        num: "II",
        inquireType: "Villas",
        inquireLabel: "Inquire about Villas, Charters, Cruises & Flights",
        lede: "Private villas, crewed yachts, private jets, cruises, and flights — arranged through partners we know and trust.",
        feeTiers: [
          {
            label: "Villas & Charters",
            description:
              "Whether you have a particular villa, yacht, or private jet in mind, or would like us to find the right fit, we arrange it with the same personal attention as any hotel reservation, and stay in touch with the owner, crew, or operator before you arrive.",
            investment: "Planning fees, if any, are discussed during your consultation.",
          },
          {
            label: "Cruises",
            description:
              "If you already know which cruise line and sailing you'd like to book, we can arrange it on your behalf with the same care and attention. Cruises often include onboard credit and other benefits depending on the ship, sailing, and partner program. Among the cruise lines we work with are Aman at Sea, Belmond, Explora Journeys, Four Seasons Yachts, National Geographic | Lindblad Expeditions, Orient Express Sailing Yachts, Ponant, Sea Cloud Cruises, Silversea, The Ritz-Carlton Yacht Collection, and Uniworld.",
            investment: "Always complimentary.",
          },
          {
            label: "Flights",
            description:
              "Flights from premium economy through first class are arranged and managed alongside the rest of your itinerary. When plans change, our flights desk team is there, with 24/7 support when a flight is delayed, a connection shifts, or the unexpected happens mid-trip.",
            investment:
              "A $50 per person ticketing fee applies to flight bookings. Any additional planning fees are discussed during your consultation.",
          },
        ],
        finenote:
          "Share your dates, destination, and party size, and we'll send a curated selection of options.",
      },
    ],
  },
  {
    slug: "signature-experiences",
    img: "/photos/experience-atlantic-waves.jpg",
    imgAlt: "Atlantic waves rolling in under a grey sky",
    blocks: [
      {
        title: "Signature Experiences",
        num: "IV",
        inquireType: "Signature Experiences",
        inquireLabel: "Inquire about Signature Experiences",
        lede: "Sometimes the experience is the reason for the trip — and everything else is planned around it.",
        paragraphs: [
          "Through our trusted destination partners, we arrange the moments that are difficult to find or book on your own — from a big-wave experience in Nazaré to a private chef at your villa or a guided day with a local expert. Whether it's a single experience or the centerpiece of a larger journey, we can plan the stay, transportation, and the rest of the trip around it.",
          "We also secure access to the events worth traveling for, from a regatta on the Riviera or links golf by the sea to the World Cup and front-row concerts.",
        ],
        items: [
          "Big-wave experiences in Nazaré",
          "Surf expeditions to remote breaks, with guides who know the water",
          "Private yacht days and sailing events, such as Les Voiles de St-Tropez and the America's Cup",
          "Sporting events on the coast: Formula 1 on the Riviera and in Miami, and links golf at St Andrews, the Open, and Pebble Beach",
          "VIP concert experiences",
          "Private food and culinary experiences, including chefs at your villa",
          "Guided days with local experts and specialists",
          "Tickets and hospitality for the world's marquee events: the Masters, the Ryder Cup, the Super Bowl, the World Cup, and more",
          "Accommodations and transportation planned around the experience",
          "Arranged for individuals, couples, families, and groups",
        ],
        investment: "Planning fees, if any, are discussed during your consultation",
      },
    ],
  },
];

function splitInHalf<T>(items: T[]): [T[], T[]] {
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)];
}

function BlockContent({ block }: { block: Block }) {
  return (
    <div>
      <h2 className="text-3xl md:text-4xl">{block.title}</h2>
      <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-muted-foreground">
        {block.lede}
      </p>

      {block.bestFor && (
        <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-foreground/90">
          <span className="eyebrow mr-2 !text-mist">Best suited for</span>
          {block.bestFor}
        </p>
      )}

      {block.paragraphs?.map((p) => (
        <p
          key={p.slice(0, 24)}
          className="mt-4 max-w-xl text-sm font-light leading-relaxed text-muted-foreground"
        >
          {p}
        </p>
      ))}

      {block.quote && (
        <p className="mt-6 max-w-xl font-display text-xl italic leading-snug text-foreground">
          {block.quote}
        </p>
      )}

      {block.paragraphs2?.map((p) => (
        <p
          key={p.slice(0, 24)}
          className="mt-4 max-w-xl text-sm font-light leading-relaxed text-muted-foreground"
        >
          {p}
        </p>
      ))}

      {block.items && (
        <div className="mt-8 grid max-w-xl gap-x-8 gap-y-3 sm:grid-cols-2">
          {splitInHalf(block.items).map((column, i) => (
            <ul key={i} className="space-y-3">
              {column.map((item) => (
                <li
                  key={item}
                  className="border-b border-border pb-3 pr-4 text-sm font-light leading-snug tracking-wide"
                >
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      )}

      {block.investment && (
        <p className="mt-8 text-sm font-light text-muted-foreground">{block.investment}</p>
      )}
      {block.investmentNote && (
        <p className="mt-1 text-sm font-medium text-foreground">{block.investmentNote}</p>
      )}

      {block.pricingNote && (
        <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-foreground/90">
          {block.pricingNote}
        </p>
      )}

      {block.feeTiers && (
        <div className="mt-8 space-y-6">
          {block.feeTiers.map((tier) => (
            <div key={tier.label} className="border-t border-border pt-5">
              <p className="font-display text-lg text-foreground">{tier.label}</p>
              <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-muted-foreground">
                {tier.description}
              </p>
              <p className="mt-2 text-sm font-light italic text-muted-foreground">
                {tier.investment}
              </p>
            </div>
          ))}
        </div>
      )}

      {block.finenote &&
        (Array.isArray(block.finenote) ? block.finenote : [block.finenote]).map((note) => (
          <p
            key={note.slice(0, 24)}
            className="mt-4 max-w-xl text-xs font-light italic leading-relaxed text-muted-foreground/80"
          >
            {note}
          </p>
        ))}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {block.inquireType && (
          <Link
            to="/inquire"
            search={{ type: block.inquireType }}
            className="eyebrow border border-border px-5 py-3 text-highlight transition-colors hover:bg-highlight hover:text-primary-foreground"
          >
            {block.inquireLabel ?? "Inquire about this"}
          </Link>
        )}

        {block.externalLink && (
          <a
            href={block.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow border border-border px-5 py-3 text-highlight transition-colors hover:bg-highlight hover:text-primary-foreground"
          >
            {block.externalLinkLabel ?? "Learn more"}
          </a>
        )}
      </div>
    </div>
  );
}

function OfferingRow({ offering, index }: { offering: Offering; index: number }) {
  const imageFirst = index % 2 === 0;
  const hasImage = Boolean(offering.img);

  return (
    <div
      id={offering.slug}
      className="scroll-mt-28 border-t border-border py-14 first:pt-0 md:py-16"
    >
      {hasImage ? (
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div className={imageFirst ? "md:order-1" : "md:order-2"}>
            <img
              src={offering.img}
              alt={offering.imgAlt}
              loading="lazy"
              width={900}
              height={1125}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className={`space-y-14 ${imageFirst ? "md:order-2" : "md:order-1"}`}>
            {offering.blocks.map((block) => (
              <BlockContent key={block.title} block={block} />
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-14">
          {offering.blocks.map((block) => (
            <BlockContent key={block.title} block={block} />
          ))}
        </div>
      )}
    </div>
  );
}

function Services() {
  return (
    <>
      <PageHeader
        centered
        eyebrow="Services"
        title="Work with Us."
        intro="From a single hotel stay to a fully planned trip, we would love to work with you. Every trip is planned around your preferences and how you want your time away to feel."
        introClassName="max-w-4xl"
      />

      <div className="-mt-10 mb-10 text-center md:-mt-14">
        <Link to="/inquire" className="btn-arp-outline">
          Inquire
        </Link>
      </div>

      <Section className="!pt-0 !pb-12 md:!pb-16">
        {offerings.map((offering, i) => (
          <OfferingRow key={offering.slug} offering={offering} index={i} />
        ))}
      </Section>

      <Section className="!pt-0 !pb-12 md:!pb-16">
        <div className="border-t border-border pt-14 text-center">
          <p className="eyebrow">Policy</p>
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl md:text-4xl">Planning & Fee Policy</h2>
          <div className="mx-auto mt-8 max-w-2xl space-y-4 text-sm font-light leading-relaxed text-muted-foreground">
            <p>Hotel and cruise bookings are always complimentary.</p>
            <p>
              Any other planning or service fees are agreed with you during your consultation, are
              due in full before work begins, and are non-refundable.
            </p>
            <p>
              Fees are separate from travel costs, bookings, and other third-party charges unless
              otherwise noted.
            </p>
          </div>
        </div>
      </Section>

      <Section className="!pt-0 !pb-12 md:!pb-16">
        <div className="text-center">
          <Link to="/inquire" className="btn-arp">
            Begin an inquiry
          </Link>
        </div>
      </Section>
    </>
  );
}
