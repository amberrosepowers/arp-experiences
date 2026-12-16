import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section } from "@/components/page-shell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — ARP Experiences" },
      {
        name: "description",
        content:
          "Coastal stays, itineraries and signature experiences, and group travel and retreats from ARP Experiences. Hotel and cruise bookings are always complimentary.",
      },
      { property: "og:title", content: "Services — ARP Experiences" },
      {
        property: "og:description",
        content: "Coastal stays, itineraries and experiences, and group travel.",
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
    slug: "coastal-stays",
    img: "/photos/alluz-golden-french-doors.jpg",
    imgAlt: "Tall French doors opening onto a balcony above the beach in golden light",
    blocks: [
      {
        title: "Coastal Stays",
        num: "I",
        inquireType: "Hotel Booking",
        inquireLabel: "Inquire about a stay",
        lede: "Beachfront hotels, island resorts, and seaside villas, booked with a more personal layer. Whether you already know where you want to stay or would like us to find it, we take care of the rest.",
        bestFor:
          "A single stay by the sea, a cruise or small-ship sailing, or a villa for the week.",
        paragraphs: [
          "We connect directly with the property before you arrive, sharing who you are, what matters to you, and how you'd like the stay to feel, so the right people know you're coming. The experience isn't simply what comes with the room. It's how you're welcomed into it.",
          "The same care extends to cruises and small-ship sailings, among them Sea Cloud, Aman at Sea, Four Seasons Yachts, Orient Express, Ponant, and The Ritz-Carlton Yacht Collection, and to private villas and crewed yachts. Existing clients can also reserve select hotels on their own time through our client portal, with every stay still personally looked after by us.",
          "Through our preferred partner relationships, stays come with benefits that may not be available through direct bookings, credit card portals, or other booking platforms:",
        ],
        items: [
          "Daily breakfast for up to two guests per room",
          "Room or suite upgrade, subject to availability",
          "Early check-in and late check-out, subject to availability",
          "Hotel or resort credit",
          "Exclusive welcome amenities",
          "Additional benefits based on the property and partner program",
        ],
        investment: "Hotel and cruise bookings are always complimentary",
        pricingNote:
          "Share your dates and the coastline you have in mind, and we'll send a curated selection of stays at no cost. For villas and yacht charters, planning fees, if any, are discussed during your consultation.",
        externalLink: "https://trips.foratravel.com/arp-experiences/book",
        externalLinkLabel: "Client Portal",
      },
    ],
  },
  {
    slug: "itineraries-experiences",
    img: "/photos/coast-aerial-cliffs-bay.jpg",
    imgAlt: "Cliffs above a wide Atlantic bay, with a seaside town beyond",
    blocks: [
      {
        title: "Itineraries & Experiences",
        num: "II",
        inquireType: "Itinerary Planning",
        inquireLabel: "Inquire about a trip",
        lede: "A trip shaped around the water: the right stretch of coast, the right places to stay, and the moments that make the journey worth it.",
        bestFor:
          "Multi-stop coastal trips, island hopping, and travelers who want a signature experience at the heart of the trip.",
        paragraphs: [
          "We design each itinerary around your preferences and how you want the time away to feel, from a drive down the Portuguese coast to a week between islands. Through trusted local partners, we arrange the experiences that are hard to find on your own: a morning with a big-wave surf team in Nazaré, a private sail along the coastline, a long lunch at the beach table worth the journey.",
        ],
        items: [
          "Consultation call about your travel style and goals for the trip",
          "Coastal stays selected around your preferences",
          "Preferred partner benefits where applicable",
          "Signature experiences: surf, sailing, diving, and private boat days",
          "Transfers, drivers, ferries, and flights",
          "Dining and spa introductions through the hotel concierge",
          "A digital itinerary with every confirmation in one place",
          "Trusted local partners on call while you're away",
          "Pre-trip call the week before departure",
          "Post-trip call to refine future travel",
        ],
        investment: "Your first itinerary with us is complimentary",
        finenote:
          "For trips after that, planning fees, if any, are discussed during your consultation and outlined in one quote before work begins.",
      },
    ],
  },
  {
    slug: "group-travel",
    img: "/photos/roundhill-pavilion.jpg",
    imgAlt: "Open pavilion with striped awnings and a checkered floor, looking out to the sea",
    blocks: [
      {
        title: "Group Travel & Retreats",
        num: "III",
        inquireType: "Group Travel",
        inquireLabel: "Inquire about a group",
        lede: "Some of the most meaningful travel happens together. We find the coastal setting that suits your group, then take care of the logistics around it.",
        bestFor:
          "Leadership off-sites, incentive trips, wellness and surf retreats, weddings, and milestone celebrations.",
        paragraphs: [
          "ARP Experiences sources beachfront resorts, island hotels, villas, and small ships, and negotiates group rates, room blocks, amenities, upgrades, and concessions on your behalf. When the trip calls for it, we build the shared moments too: a day in the water, a sunset sail, a long table by the sea.",
        ],
        items: [
          "Hotel, resort, and venue sourcing",
          "Room block and rate negotiation",
          "Meeting space and F&B minimums",
          "Leadership off-sites and incentive trips",
          "Wellness and surf retreats",
          "Weddings and milestone celebrations",
          "Multigenerational trips",
          "Group sailings and yacht charters",
        ],
        feeTiers: [
          {
            label: "Group Room Blocks",
            investment: "Complimentary",
            description:
              "If you already know where you'd like your group to stay and only need the room block and bookings arranged, there is no planning fee.",
          },
          {
            label: "Group Sourcing & Planning",
            investment: "Discussed during your consultation",
            description:
              "When you'd like us to find the right property, negotiate on your behalf, and plan the experiences around it, any planning fee reflects the scope of your group and is agreed before work begins.",
          },
        ],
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
      <p className="font-display text-2xl text-brass">{block.num}</p>
      <h2 className="mt-2 text-3xl md:text-4xl">{block.title}</h2>
      <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-muted-foreground">
        {block.lede}
      </p>

      {block.bestFor && (
        <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-foreground/90">
          <span className="eyebrow mr-2 !text-brass">Best suited for</span>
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
        <div className="mt-8 grid max-w-xl gap-x-8 sm:grid-cols-2">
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
        intro="Three ways to travel the coast with us, from a single seaside stay to a trip shaped around the water. Each is planned around your preferences and how you want the time away to feel."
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
          <p className="eyebrow">Also arranged</p>
          <p className="mx-auto mt-6 max-w-2xl text-sm font-light leading-relaxed text-muted-foreground">
            Flights from premium economy to first class, private aviation, and access to hard-to-get
            events, arranged alongside any of the above.
          </p>
        </div>
      </Section>

      <Section className="!pt-0 !pb-12 md:!pb-16">
        <div className="border-t border-border pt-14 text-center">
          <p className="eyebrow">Policy</p>
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl md:text-4xl">Planning & Fee Policy</h2>
          <div className="mx-auto mt-8 max-w-2xl space-y-4 text-sm font-light leading-relaxed text-muted-foreground">
            <p>
              Hotel and cruise bookings are always complimentary, and so is the planning of your
              first itinerary with us.
            </p>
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
