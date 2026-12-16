import { createFileRoute, Link } from "@tanstack/react-router";

const heroPlaceholder = "/photos/roundhill-infinity-pool.jpg";
const founderPortrait = "/photos/founder-amber.jpg";

const cardStays = "/photos/offering-hotel-seafront-room.jpg";
const cardVillas = "/photos/service-travel-malta.jpg";
const cardExperiences = "/photos/beach-restaurant-sunset.jpg";
const cardSignature = "/photos/nazare-single-wave.jpg";
const cardGroup = "/photos/comporta-indoor-pool.jpg";
const wideSuite = "/photos/white-ocean-suite.jpg";
const promiseBackground = "/photos/comporta-empty-beach.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARP Experiences — Designing exceptional stays & experiences along the world’s most beautiful coastlines." },
      {
        name: "description",
        content:
          "ARP Experiences is a relationship-led travel company specializing in coastal travel: beachfront hotels, island escapes, surf and sailing, and exceptional seaside stays.",
      },
      {
        property: "og:title",
        content: "ARP Experiences — Designing exceptional stays & experiences along the world’s most beautiful coastlines.",
      },
      {
        property: "og:description",
        content: "Exceptional places. Personal relationships. Experiences worth remembering.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://www.arpexperiences.com/photos/coast-dunes-beach-club-wide.jpg",
      },
      { property: "og:image:width", content: "2133" },
      { property: "og:image:height", content: "1600" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://www.arpexperiences.com/photos/coast-dunes-beach-club-wide.jpg",
      },
    ],
  }),
  component: Home,
});

const testimonials = [
  {
    name: "Brandon S.",
    context: "Hotel Chelsea, New York",
    quote:
      "Amber took the time to recommend hotels based on exactly what we liked, and managed to get us an amazing rate along with a free suite upgrade, welcome gift, and other perks.",
  },
  {
    name: "Meghan K.",
    context: "Château Grattequina, France",
    quote:
      "Amber went above and beyond in helping us secure our reservations, especially with some international banking snafus — she was incredibly wonderful and we can't wait to book with her again.",
  },
  {
    name: "Gabriel H.",
    context: "Unico 20°N 87°W, Riviera Maya",
    quote:
      "Amber was incredibly helpful! She is knowledgeable about the resort and the area, and gave valuable information so the trip was tailor made. Having booked trips without help before, I'd most definitely contact her again.",
  },
  {
    name: "Hubert T.",
    context: "Mezzatorre Hotel & Thermal Spa, Italy",
    quote:
      "Amber Powers is the epitome of a perfect travel agent. Every detail was arranged to perfection, with each hotel greeting us with handwritten notes. Her regular check-ins ensured everything ran smoothly.",
  },
  {
    name: "Lindsey R.",
    context: "Lotte New York Palace",
    quote:
      "In Amber I trust! She told me she didn't think I'd love this hotel, but I was in a jam and on a budget — she got me upgraded and it was fantastic. I only want to travel with her as my guide from here on out.",
  },
  {
    name: "Paige P.",
    context: "Hotel Van Zandt, Austin",
    quote:
      "Amber is one of the best travel advisors I have ever worked with. Her recommendations are so thoughtful that even for places she's never been, you'd never know it. Highly recommend working with her.",
  },
  {
    name: "Ali B.",
    context: "The Manner, New York",
    quote:
      "Working with Amber makes everything easier! She makes sure I feel comfortable and taken care of, with great perks like room upgrades and F&B credits that help me get the most out of a hotel.",
  },
  {
    name: "Joel P.",
    context: "Surf & Sand Resort, Laguna Beach",
    quote:
      "Amber is a travel genius. She understands our needs and wants and is always on point with her suggestions. She goes above and beyond and has beautiful taste.",
  },
  {
    name: "Ashley G.",
    context: "Il Borro, Tuscany",
    quote:
      "Working with Amber was so easy! I told her what I was looking for and she found the most amazing places to stay. Could not be happier!",
  },
  {
    name: "Scott C.",
    context: "Amanera, Dominican Republic",
    quote:
      "Amber is a consummate professional — always knowledgeable about the resorts and great with communication and details.",
  },
  {
    name: "Patricia P.",
    context: "Southall Farm & Inn, Franklin",
    quote:
      "Amber is terrific and we enjoy working with her. She is very responsive, and we appreciate her customer service and attention to detail.",
  },
  {
    name: "Elizabeth J.",
    context: "Four Seasons Hotel at The Surf Club, Miami",
    quote:
      "Amber was so helpful! She got everything we needed booked, checked in regularly, and was absolutely a pleasure to work with. We will definitely use her again!",
  },
  {
    name: "Meagan R.",
    context: "COMO Parrot Cay, Turks and Caicos",
    quote:
      "Amber had great suggestions to accommodate our desired locations, priorities, and price range. She was informative and efficient, and made the process smooth and seamless.",
  },
];

const services = [
  {
    n: "I",
    label: "Hotel Booking",
    body: "Preferred partner perks and VIP treatment, booked through our direct hotel relationships — breakfast, upgrades, hotel credits, early check-in & late check-out, where available.",
    to: "hotel-bookings",
    img: cardStays,
  },
  {
    n: "III",
    label: "Bespoke Itinerary Planning",
    body: "From accommodations, transportation and tours to optional concierge planning — itineraries planned intentionally around how you want your travel experience to feel.",
    to: "itinerary-planning",
    img: cardExperiences,
  },
  {
    n: "V",
    label: "Group Travel & Retreats",
    body: "From hotel sourcing to room blocks, rate negotiation, meeting spaces, and concessions — let us help guide your off-sites, weddings, retreats, corporate gatherings, and milestone celebrations.",
    to: "group-travel",
    img: cardGroup,
  },
  {
    n: "II",
    label: "Villas, Charters, Cruises & Flights",
    body: "Private villas, yacht charters, private aviation, cruises, and flights — arranged individually or in addition to other planning services.",
    to: "villas-charters-cruises",
    img: cardVillas,
  },
  {
    n: "IV",
    label: "Signature Experiences",
    body: "The experience the trip is built around — big-wave days in Nazaré, surf expeditions, regattas and Formula 1 on the Riviera, links golf by the sea, VIP concerts, and private culinary experiences.",
    to: "signature-experiences",
    img: cardSignature,
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
          <img
            src={heroPlaceholder}
            alt="Infinity pool with a lone palm, opening onto a deep blue bay"
            width={1440}
            height={1920}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Cream spacer */}
      <div className="h-16 md:h-24" />

      {/* Statement */}
      <section className="bg-deep text-primary-foreground">
        <div className="mx-auto max-w-[1400px] px-6 py-16 text-center md:px-12 md:py-20">
          <h1 className="mx-auto max-w-4xl text-5xl leading-[1.05] md:text-7xl">
            Designing exceptional stays &amp; experiences along the world&rsquo;s most beautiful
            coastlines.
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-base font-light leading-relaxed text-pretty !text-primary-foreground/80 md:text-lg">
            ARP Experiences is a relationship-led travel company born from a love of hotels,
            hospitality and experience design.
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-base font-light leading-relaxed text-pretty !text-primary-foreground/80 md:text-lg">
            We have a deep admiration for the ocean and every shore it touches: a rugged Atlantic
            coastline, a glamorous riviera, a remote island with world-class surf, a fishing village
            at first light, or open water from the deck of a yacht. Just as much, we love a
            well-considered hotel, one with warmth, character, beautiful design and genuine
            hospitality.
          </p>
          <p className="mx-auto mt-10 max-w-2xl font-display text-lg italic leading-snug text-pretty !text-primary-foreground/80 md:text-xl">
            We don&rsquo;t simply arrange travel; we design how it feels.
          </p>
          <Link to="/inquire" className="btn-arp-ghost mt-10">
            Inquire
          </Link>
        </div>
      </section>

      {/* Services */}
      <div>
        <section className="mx-auto max-w-[1400px] px-6 pt-16 pb-24 md:px-12 md:pt-20 md:pb-32">
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 sm:[&>*:last-child:nth-child(odd)]:mx-auto sm:[&>*:last-child:nth-child(odd)]:w-[calc(50%-1.25rem)]">
            {services.map((s) => (
              <Link key={s.label} to="/services" hash={s.to} className="group block">
                <div className="overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.label}
                    loading="lazy"
                    width={900}
                    height={1125}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="link-underline mt-6 inline-block text-2xl">{s.label}</h3>
                <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-14">
            <Link to="/services" className="eyebrow link-underline">
              All services
            </Link>
          </div>
        </section>
      </div>

      {/* Hotel image */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-12 md:pb-32">
        <img
          src={wideSuite}
          alt="Bright white hotel suite with floor-to-ceiling windows open to the sea"
          loading="lazy"
          width={2000}
          height={1500}
          className="aspect-[4/3] w-full object-cover md:aspect-[16/9]"
        />
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-deep text-primary-foreground">
        <img
          src={promiseBackground}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-deep/55" />
        <div className="relative mx-auto max-w-[1400px] px-6 py-28 text-center md:px-12 md:py-36">
          <p className="eyebrow !text-primary-foreground/70">Brand promise</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">
            Exceptional places. Personal relationships. Experiences worth remembering.
          </h2>
          <Link to="/inquire" className="btn-arp-ghost mt-12">
            Begin an inquiry
          </Link>
        </div>
      </section>

      {/* Founder */}
      <section>
        <div className="mx-auto max-w-[1400px] px-6 pb-12 pt-24 md:px-12 md:pb-16 md:pt-32">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <img
              src={founderPortrait}
              alt="Portrait of Amber Rose Powers, founder of ARP Experiences"
              loading="lazy"
              width={1440}
              height={1920}
              className="aspect-[4/5] w-full max-w-[300px] mx-auto object-cover object-[center_65%]"
            />
            <div>
              <p className="eyebrow">Our Founder</p>
              <h2 className="mt-6 text-4xl md:text-5xl">Amber Rose Powers</h2>
              <p className="mt-8 text-base font-light leading-relaxed text-muted-foreground">
                Amber Rose Powers is a luxury travel and hospitality leader with over two decades of
                experience building the kinds of places and experiences people never forget. She is
                highly relationship-driven, with an instinct for what makes people feel genuinely
                cared for, connected, and at home.
              </p>
              <p className="mt-6 font-display text-xl italic leading-snug text-foreground">
                She is drawn to the places where land meets the sea, and where hospitality and a
                sense of place come together.
              </p>
              <Link to="/about" className="eyebrow link-underline mt-10 inline-block">
                Read her story
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials */}
      <section className="mx-auto max-w-[1400px] px-6 pt-14 pb-12 md:px-12 md:pt-16 md:pb-16">
        <div className="text-center">
          <p className="eyebrow">Client Reviews</p>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl md:text-5xl">
            Trusted by discerning travelers.
          </h2>
        </div>
        <div className="mt-16 -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:-mx-12 md:px-12">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="w-[300px] shrink-0 snap-start border border-border p-8 md:w-[360px]"
            >
              <p className="font-display text-3xl text-mist">&ldquo;</p>
              <p className="-mt-4 text-sm font-light leading-relaxed text-muted-foreground">
                {t.quote}
              </p>
              <p className="mt-6 text-sm text-foreground">{t.name}</p>
              <p className="mt-1 text-xs font-light text-muted-foreground/70">{t.context}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
