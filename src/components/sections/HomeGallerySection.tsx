import Image from "next/image";
import Link from "next/link";

const FEATURED_MANDIRS = [
  {
    image: "/gallery/HOME_4.png",
    alt: "White Ram Darbar Corian mandir with carved arch, standing pillars and illuminated backdrop",
    title: "Ram Darbar Corian Mandir",
    description: "A premium Ram Darbar mandir with a grand carved arch, LED-ready backdrop and elegant storage.",
    size: "4 × 5 feet",
    material: "Corian",
  },
  {
    image: "/gallery/HOME_5.png",
    alt: "White Corian mandir with Krishna flute back panel, ornate pillars and carved storage base",
    title: "Krishna Flute Corian Mandir",
    description: "A detailed backlit-style Krishna design with decorative pillars and a spacious storage base.",
    size: "5 × 6 feet",
    material: "Corian",
  },
  {
    image: "/gallery/HOME_6.png",
    alt: "White curved Corian mandir with Om motif, carving and round pillars",
    title: "Om Corian Mandir",
    description: "A curved om with round pillars and curved shapaed jhoorake mandir",
    size: "5 × 6 feet",
    material: "Corian",
  },
  {
    image: "/gallery/HOME_1.png",
    alt: "Premium white Corian pooja mandir with golden Om mandala and Vaishno Temple branding",
    title: "Premium Om Mandala Mandir",
    description: "A luxurious white mandir with gold detailing, carved pillars and a radiant Om mandala.",
    size: "4 × 5 feet",
    material: "Corian",
  },
  {
    image: "/gallery/HOME_2.png",
    alt: "Compact white carved Corian mandir with Radha Krishna family artwork and floral garland",
    title: "Peacock Corian Mandir",
    description: "A graceful curved mandir featuring an Om centerpiece, peacock artwork and classic round pillars.",
    size: "5 × 6 feet",
    material: "Corian",
  },
  {
    image: "/gallery/HOME_3.png",
    alt: "Large white Corian Shiv Parivar mandir with SHIV carving and ornate side pillars",
    title: "SHIV Parivar Mandir",
    description: "A spacious Shiv Parivar mandir with carved side panels, hanging lamps and a premium storage console.",
    size: "4 × 5 feet",
    material: "Corian",
  },
];

export default function HomeGallerySection() {
  return (
    <section className="bg-[#fdfaf5] py-16 md:py-24" aria-label="Featured mandir designs">
      <div className="section-padding container-site">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FEATURED_MANDIRS.map((mandir) => (
            <Link
              key={mandir.image}
              href="/gallery"
              className="group overflow-hidden rounded-sm border border-stone-200/80 bg-white transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(70,42,18,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f4eee5]">
                <Image
                  src={mandir.image}
                  alt={mandir.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#7b4b22] backdrop-blur-sm">
                  {mandir.material}
                </span>
              </div>
              <div className="p-4 md:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#1a0e00] md:text-2xl">
                      {mandir.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#c46a16]">
                      Size: {mandir.size}
                    </p>
                  </div>
                  <span aria-hidden="true" className="mt-1 text-xl text-[#f97d08] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#6d5a48]">
                  {mandir.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center md:mt-12">
          <Link
            href="/gallery"
            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-[#f97d08] px-7 py-3 font-medium tracking-wide text-[#f97d08] transition-colors hover:bg-[#f97d08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08] focus-visible:ring-offset-2"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
