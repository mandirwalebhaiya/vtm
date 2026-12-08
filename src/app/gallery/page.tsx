import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid from "@/components/sections/GalleryGrid";

export const metadata: Metadata = {
  title: "Mandir Gallery | Vaishno Temple",
  description:
    "View handcrafted Corian and marble mandir installations by Vaishno Temple.",
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#fdfaf5]">
      {/* <section className="border-b border-[#eadfd1] pb-10 pt-32 md:pb-14 md:pt-36">
        <div className="section-padding container-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-[#8a7060]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#f97d08]"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1a0e00]">Gallery</span>
          </nav>

          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#c46a16]">
            Real Installations
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-[#1a0e00] sm:text-5xl md:text-6xl">
            Our Mandir Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6d5a48]">
            Handcrafted mandir designs created for beautiful homes across India.
          </p>
        </div>
      </section> */}

      <section className="py-10 md:py-16">
        <div className="section-padding container-site">
          <GalleryGrid />

          <div className="mt-12 flex flex-col items-center justify-center gap-3 rounded-sm border border-[#eadfd1] bg-white px-6 py-10 text-center md:py-12">
            <p className="text-sm uppercase tracking-[0.2em] text-[#c46a16]">
              Planning Your Mandir?
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#1a0e00] md:text-4xl">
              Get a Design Made for Your Home
            </h2>
            <Link
              href="/contact"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-sm bg-[#f97d08] px-7 py-3 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(249,125,8,0.22)] transition-colors hover:bg-[#e06200] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08] focus-visible:ring-offset-2"
            >
              Request a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
