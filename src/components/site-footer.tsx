import { Link } from "@tanstack/react-router";

const instagramPreview = [
  "/photos/lisbon-azulejo-hallway.jpg",
  "/photos/roundhill-umbrella-infinity-pool.jpg",
  "/photos/white-suite-ocean-view.jpg",
  "/photos/clear-turquoise-bay.jpg",
  "/photos/roundhill-white-pavilion.jpg",
  "/photos/surf-lineup-soft-blue.jpg",
  "/photos/sea-cloud-deck.jpg",
  "/photos/nazare-blue-bay-cliffs.jpg",
  "/photos/aethos-arched-windows.jpg",
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-deep text-primary-foreground md:mt-20">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl tracking-[0.18em]">ARP</p>
            <p className="eyebrow mt-2 !text-primary-foreground/70">Experiences</p>
            <p className="mt-8 max-w-sm font-display text-2xl leading-snug text-primary-foreground/90">
              Travel, thoughtfully experienced.
            </p>
          </div>

          <div>
            <p className="eyebrow !text-primary-foreground/60">Explore</p>
            <ul className="mt-6 space-y-3 text-sm font-light">
              <li>
                <Link to="/about" className="link-underline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="link-underline">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow !text-primary-foreground/60">Connect</p>
            <ul className="mt-6 space-y-3 text-sm font-light">
              <li>
                <Link to="/inquire" className="link-underline">
                  Begin an Inquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-primary-foreground/20 pt-10">
          <a
            href="https://www.instagram.com/arpexperiences"
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow link-underline !text-primary-foreground/70"
          >
            @arpexperiences
          </a>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-9">
            {instagramPreview.map((src) => (
              <a
                key={src}
                href="https://www.instagram.com/arpexperiences"
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  width={200}
                  height={200}
                  className="aspect-square w-full object-cover opacity-90 transition-opacity hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-primary-foreground/20 pt-8 text-xs font-light tracking-wide text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>&copy; {new Date().getFullYear()} ARP Experiences</p>
            <div className="flex gap-x-4 md:hidden">
              <Link to="/privacy-policy" className="link-underline">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions" className="link-underline">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <Link to="/privacy-policy" className="link-underline hidden md:inline">
            Privacy Policy
          </Link>
          <Link to="/terms-conditions" className="link-underline hidden md:inline">
            Terms &amp; Conditions
          </Link>

          <p>An Independent Affiliate of Fora Travel, a Virtuoso Company</p>
        </div>
      </div>
    </footer>
  );
}
