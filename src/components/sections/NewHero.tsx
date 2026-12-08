import Button from "@/components/ui/Button";

export default function NewHero() {
  return (
    <section
      aria-labelledby="new-hero-title"
      className="relative isolate overflow-hidden bg-[#fbf6ed] px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:px-12 lg:pb-28 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-12 h-[34rem] w-[34rem] rounded-full border border-[#d9bd8c]/30 sm:right-[-8rem] lg:right-[4%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-[26rem] w-[26rem] rounded-full border border-[#d9bd8c]/30 sm:right-[-5rem] lg:right-[8%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-full bg-[radial-gradient(ellipse_at_78%_48%,rgba(249,125,8,0.10),transparent_38%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d9bd8c]/60 bg-white/70 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#805c2b] sm:text-xs">
            <span aria-hidden="true" className="text-[#e48218]">✦</span>
            Handcrafted for your sacred space
          </p>

          <p className="mb-4 font-devanagari text-lg text-[#b46a14] sm:text-xl">
            🕉 | हर घर में हो एक सुंदर मंदिर
          </p>

          <h1
            id="new-hero-title"
            className="mb-6 font-display text-5xl font-medium leading-[0.98] tracking-tight text-[#281b10] sm:text-6xl lg:text-7xl"
          >
            Corian Mandir
            <br />
            <span className="italic text-[#b46a14]">Gallery,</span> Kirti Nagar, Delhi
          </h1>

          <p className="mb-9 max-w-lg text-base leading-7 text-[#6d5b49] sm:text-lg sm:leading-8">
            Bring home a place for prayer, peace, and the moments that matter.
            Thoughtfully handcrafted mandirs, made to feel like they belong.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/gallery" size="lg" className="!rounded-full !tracking-[0.12em]">
              Discover our mandirs
            </Button>
            <Button
              href="/contact"
              size="lg"
              variant="outline"
              className="!rounded-full !border-[#b9935a] !text-[#684c27] hover:!border-[#f97d08] hover:!text-white !tracking-[0.12em]"
            >
              Design yours
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#d9bd8c]/50 pt-6 text-sm text-[#76634e]">
            <span><strong className="font-semibold text-[#382819]">10,000+</strong> happy homes</span>
            <span><strong className="font-semibold text-[#382819]">Made to order</strong> with care</span>
            <span><strong className="font-semibold text-[#382819]">Pan-India</strong> delivery</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] px-3 pb-10 sm:px-8 sm:pb-12">
          <div
            aria-hidden="true"
            className="absolute inset-x-7 bottom-5 top-6 rounded-[2rem] bg-[#ddc7a2]/50 shadow-[0_35px_80px_rgba(85,57,24,0.18)] sm:inset-x-12 sm:bottom-8"
            style={{ transform: "perspective(1200px) rotateY(-8deg) rotateX(2deg) translate(12px, 12px)" }}
          />
          <div
            className="group relative overflow-hidden rounded-[1.65rem] border-[7px] border-white bg-[#eee3d2] shadow-[0_30px_75px_rgba(64,43,20,0.22)] transition-transform duration-700 ease-out hover:rotate-0 sm:rounded-[2rem] sm:border-[10px]"
            style={{ transform: "perspective(1200px) rotateY(-8deg) rotateX(2deg)" }}
          >
            <img
              src="/gallery/Home_6.png"
              alt="Handcrafted white mandir with ornate pillars and warm golden lighting"
              className="aspect-[0.94] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#442b0c]/15 via-transparent to-white/20"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/50 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:px-5 sm:py-4">
              <div>
                <p className="font-display text-lg font-semibold text-[#382819] sm:text-xl">
                  Crafted with devotion
                </p>
                <p className="mt-0.5 text-xs tracking-wide text-[#806b53]">
                  Made for your home, made to last
                </p>
              </div>
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-full bg-[#fff3df] text-lg text-[#b46a14]"
              >
                ॐ
              </span>
            </div>
          </div>
          <div className="absolute -left-1 top-10 hidden rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_12px_30px_rgba(64,43,20,0.12)] backdrop-blur sm:block lg:-left-4">
            <p className="font-devanagari text-sm text-[#9a6018]">शुभ लाभ</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#88745b]">A home for prayer</p>
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-1 top-1/4 -z-10 h-24 w-24 rounded-full bg-[#f7d8a6]/50 blur-2xl sm:-right-4 sm:h-36 sm:w-36"
          />
        </div>
      </div>
    </section>
  );
}
