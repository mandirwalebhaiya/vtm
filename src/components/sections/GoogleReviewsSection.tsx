import GoogleReviewsCarousel from "@/components/sections/GoogleReviewsCarousel";

export default function GoogleReviewsSection() {
  return (
    <section
      className="bg-[#f7f7f7] py-16 md:py-24"
      aria-label="Google customer reviews"
    >
      <div className="section-padding container-site">
        <GoogleReviewsCarousel />
      </div>
    </section>
  );
}
