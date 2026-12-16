import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section } from "@/components/page-shell";

const founderPortrait = "/photos/founder-amber.jpg";
const partnersImage = "/photos/white-ocean-suite.jpg";
const approachImage = "/photos/aethos-arched-lounge.jpg";
const coastImage = "/photos/wave-rocks-loungers.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ARP Experiences" },
      {
        name: "description",
        content:
          "ARP Experiences designs exceptional stays and experiences along the world's most beautiful coastlines. Founded by Amber Rose Powers.",
      },
      { property: "og:title", content: "About — ARP Experiences" },
      {
        property: "og:description",
        content:
          "Founded by Amber Rose Powers, ARP Experiences approaches travel through a hospitality lens.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://www.arpexperiences.com/photos/coast-dunes-beach-club-wide.jpg",
      },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "2133" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://www.arpexperiences.com/photos/coast-dunes-beach-club-wide.jpg",
      },
    ],
  }),
  component: About,
});

const approach = [
  {
    title: "Relationship-Led",
    body: "Exceptional travel begins with understanding people. We build relationships with our clients, our hospitality partners, and the destinations we represent.",
  },
  {
    title: "Hospitality-Rooted",
    body: "We understand what makes people feel welcomed, cared for, and genuinely considered — because we have lived it from inside the industry.",
  },
  {
    title: "Experience-Driven",
    body: "We think about where you stay, where you gather, what you do, who you meet, and how it all comes together.",
  },
  {
    title: "Well-Connected",
    body: "Our relationships across hotels, destinations, and hospitality professionals bring insight, access, value, and a personal touch.",
  },
  {
    title: "Personally Edited",
    body: "We don't believe in overwhelming clients with endless options. We believe in knowing enough to recommend the right ones.",
  },
  {
    title: "Detail-Oriented",
    body: "The location, the atmosphere, the welcome, the room choice, the amenities, the F&B, the design, the hospitality — it all matters to us.",
  },
];

const partners = [
  "Aman",
  "Auberge Collection",
  "Belmond — Bellini Club",
  "Dorchester Collection — Diamond Club",
  "Four Seasons — Preferred Partner",
  "Hilton for Luxury",
  "Hyatt Privé",
  "IHG Destined",
  "Langham — Couture",
  "Mandarin Oriental — Fan Club",
  "Marriott — STARS & Luminous",
  "Maybourne — Illustrated",
  "Oetker Hotels — Masterpiece Collection",
  "One&Only",
  "Preferred Hotels & Resorts",
  "Relais & Châteaux",
  "Rocco Forte — Knights",
  "Rosewood — Elite",
  "Shangri-La Hotels & Resorts",
  "The Leading Hotels of the World",
  "The Peninsula — PenClub",
  "Virtuoso",
  "Waldorf Astoria Hotels & Residences",
];

function About() {
  return (
    <>
      <PageHeader
        centered
        eyebrow="About"
        title="Where travel, hospitality, and experience design align."
        intro={[
          "ARP Experiences is a relationship-led travel company born from a love of hotels, hospitality and experience design.",
          "We have a deep admiration for the ocean and every shore it touches: a rugged Atlantic coastline, a glamorous riviera, a remote island with world-class surf, a fishing village at first light, or open water from the deck of a yacht. Just as much, we love a well-considered hotel, one with warmth, character, beautiful design and genuine hospitality.",
          "We don\u2019t simply arrange travel; we design how it feels.",
        ]}
        introClassName="max-w-4xl"
      />

      <div className="-mt-10 mb-10 text-center md:-mt-14">
        <Link to="/inquire" className="btn-arp-outline">
          Inquire
        </Link>
      </div>

      <Section className="!pt-0 !pb-0">
        <div className="grid items-start gap-14 md:grid-cols-2">
          <img
            src={approachImage}
            alt="Double-height hotel lounge with arched windows looking out to the coast"
            loading="lazy"
            width={900}
            height={1125}
            className="aspect-[4/5] w-full object-cover"
          />
          <div>
            <p className="eyebrow">Our Approach</p>
            <h2 className="mt-6 text-4xl md:text-5xl">
              We begin with you, then build the experience.
            </h2>
            <div className="mt-10 space-y-6">
              {approach.map((a) => (
                <div key={a.title} className="border-t border-border pt-5">
                  <h3 className="font-display text-xl text-highlight">{a.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">
                    {a.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="!pb-0">
        <img
          src={coastImage}
          alt="A wave breaking over dark rocks beside a terrace of white sun loungers"
          loading="lazy"
          width={1600}
          height={2133}
          className="aspect-[4/5] w-full object-cover object-[center_72%] md:aspect-[3/2]"
        />
      </Section>

      <Section className="!pb-12 md:!pb-16">
        <div>
          <div className="grid items-start gap-0 md:grid-cols-2">
            <div className="order-2 pt-14 md:order-1 md:py-4 md:pr-14">
              <p className="eyebrow">Preferred Partners</p>
              <h2 className="mt-6 max-w-lg text-3xl md:text-4xl">
                Direct relationships, meaningful benefits.
              </h2>
              <p className="mt-6 max-w-lg text-sm font-light leading-relaxed text-muted-foreground">
                We invest significant time building direct relationships with the properties we
                recommend, so our clients receive priority consideration, exclusive experiences,
                access to unpublished availability, and meaningful benefits — at no additional cost
                to you. Some of the preferred partner programs we work with:
              </p>
              <div className="mt-10 columns-2 gap-x-8">
                {partners.map((p) => (
                  <p
                    key={p}
                    className="break-inside-avoid border-b border-border py-2.5 font-display text-base"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <img
              src={partnersImage}
              alt="Bright white hotel suite with floor-to-ceiling windows open to the sea"
              loading="lazy"
              width={900}
              height={1200}
              className="order-1 aspect-[4/5] w-full object-cover md:order-2"
            />
          </div>
        </div>
      </Section>

      <Section className="!pt-12 !pb-12 md:!pt-16 md:!pb-16">
        <div className="grid items-center gap-14 md:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            <img
              src={founderPortrait}
              alt="Portrait of Amber Rose Powers, founder of ARP Experiences"
              loading="lazy"
              width={933}
              height={1400}
              className="aspect-[4/5] w-full object-cover object-[center_65%]"
            />
            <p className="eyebrow">Our Founder</p>
          </div>
          <div className="space-y-6 text-base font-light leading-relaxed text-muted-foreground">
            <p className="font-display text-3xl leading-snug text-foreground">
              Amber Rose Powers — Founder
            </p>
            <p>
              Amber Rose Powers is a luxury travel and hospitality leader with over two decades of
              experience building the kinds of places and experiences people never forget. She is
              highly relationship-driven, with an instinct for what makes people feel genuinely
              cared for, connected, and at home.
            </p>
            <p>
              Her career began in fashion, with a degree in Apparel Design and experience spanning
              design, PR, sales, and brand relationships, before she moved into real estate
              development and boutique hospitality operations.
            </p>
            <p>
              As Director of Lifestyle at Detroit Foundation Hotel — where she developed
              experiential programming and managed VIP relationships alongside a Michelin-starred
              chef — and later as Chief Relationship Officer for Aparium Hotel Group, she built
              culture-driven, community-rooted hospitality across a portfolio of fourteen boutique
              hotels nationwide.
            </p>
            <p>
              In 2022, Amber brought that same instinct into travel advising, developing a deep
              network of industry relationships and firsthand knowledge of the hotels, destinations,
              and partners that create exceptional guest experiences. In 2026, she founded ARP
              Experiences at the intersection of travel, hospitality, and experience design.
            </p>
            <p>
              The coast runs through all of it. Amber is always in search of the perfect beach, and
              she pays attention to what makes a coastline worth the journey: the feel of the sand,
              the color of the water, the nature around it, and the rhythm of the seaside towns
              nearby, from morning markets and fishing boats to long lunches by the sea and riviera
              evenings that stretch past midnight.
            </p>
            <p>
              Hotels matter just as much. For Amber, the right hotel is often the destination
              itself: a place with a point of view, a welcome that feels personal, and rooms you are
              sorry to leave. She seeks out the ones that capture where they are, then builds the
              rest of the trip around them.
            </p>
            <p className="font-display text-xl italic leading-snug text-foreground">
              She is drawn to the places where land meets the sea, and where hospitality and a sense
              of place come together.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
