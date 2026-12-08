"use client";

import { useRef } from "react";

const GOOGLE_BUSINESS_URL = "https://share.google/ceGxHsgkBfVR3gyJl";
const GOOGLE_LOGO_URL =
  "https://cdn.trustindex.io/assets/platform/Google/icon.svg";

interface GoogleReview {
  reviewId: string;
  reviewer: {
    displayName?: string;
    profilePhotoUrl?: string;
    isAnonymous?: boolean;
  };
  starRating?: "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";
  comment?: string;
  createTime?: string;
  sourceUrl?: string;
}

interface ReviewsResponse {
  reviews: GoogleReview[];
  averageRating: number | null;
  totalReviewCount: number;
}

const PROVIDED_REVIEWS: GoogleReview[] = [
  {
    reviewId: "praveen-kumar-sharma",
    reviewer: { displayName: "Praveen Kumar Sharma" },
    comment:
      "मुझे वैष्णो टेम्पल, कीर्ति नगर, दिल्ली से मंदिर खरीदने का बहुत ही अच्छा अनुभव रहा। ऑनलाइन सर्च के दौरान इस दुकान की अच्छी रेटिंग और सकारात्मक रिव्यू देखकर मैंने …",
    sourceUrl:
      "https://www.google.com/maps/contrib/101859339724285795933/reviews?hl=en-GB",
  },
  {
    reviewId: "dr-rachna-gupta",
    reviewer: { displayName: "Dr Rachna Gupta" },
    comment:
      "I am absolutely delighted with my purchase from Vaishna temple! The Korean marble Mandir is truly a masterpiece of beauty. The marble looks rich and premium. …",
    sourceUrl:
      "https://www.google.com/maps/contrib/118443158095092069388/reviews?hl=en-GB",
  },
  {
    reviewId: "subodh-saxena",
    reviewer: { displayName: "Subodh Saxena" },
    comment:
      "We purchased our temple from Vaishno Temple on 5th November 2026, and my search for the perfect temple finally came to an end! Vaishno Temple has a wonderful collection and truly reflects great dedication …",
    sourceUrl:
      "https://www.google.com/maps/contrib/111851721203138424764/reviews?hl=en-GB",
  },
  {
    reviewId: "bhawna-bhardwaj",
    reviewer: { displayName: "bhawna BHARDWAJ" },
    comment:
      "I am very satisfied with our Corian marble temple. The finishing and craftsmanship are excellent, and the work has been done neatly with great attention to detail. Special thanks to Shubham for his professionalism and dedication throughout the project. The final result looks beautiful, and we would definitely recommend his work.",
    sourceUrl:
      "https://www.google.com/maps/contrib/105953911041469363481/reviews?hl=en-GB",
  },
  {
    reviewId: "nivedita-bansal",
    reviewer: { displayName: "nivedita bansal" },
    starRating: "FIVE",
    comment:
      "Highly recommended for premium temple work! Flawless craftsmanship and an amazing shopkeeper! ⭐⭐⭐⭐⭐ We recently got a Jain Temple made by him, and the final output is absolutely …",
    sourceUrl:
      "https://www.google.com/maps/contrib/110020463673817713403/reviews?hl=en-GB",
  },
  {
    reviewId: "mukesh-malik",
    reviewer: { displayName: "Mukesh Malik" },
    comment:
      "Got our mandir customised form Vaishno Temple. Got exactly same what we selected and very beautiful and perfect one. I really liked the service and craftmanship. Highly recommend for all types of temples.",
    sourceUrl:
      "https://www.google.com/maps/contrib/111069732732835429631/reviews?hl=en-GB",
  },
  {
    reviewId: "mohit-chhabra",
    reviewer: { displayName: "Mohit Chhabra" },
    comment:
      "I recently purchased this stunning white temple, and I am absolutely blown away by the craftsmanship. The maker was incredibly skilled and paid meticulous attention to every single detail, making it look exactly like the picture I saw. The …",
    sourceUrl:
      "https://www.google.com/maps/contrib/108840130159087851450/reviews?hl=en-GB",
  },
  {
    reviewId: "chandni-tanwar",
    reviewer: { displayName: "chandni tanwar" },
    comment:
      "Received a White wooden Temple from Corian Mandir Factory Vaishno Temples Kirti Nagar and i am very pleased with the quality. The finishing, detailing, and craftsmanship are excellent. The temple looks elegant, sturdy, and was delivered in …",
    sourceUrl:
      "https://www.google.com/maps/contrib/103818632268009083031/reviews?hl=en-GB",
  },
];

const STAR_VALUES: Record<NonNullable<GoogleReview["starRating"]>, number> = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

const REVIEWS_DATA: ReviewsResponse = {
  reviews: PROVIDED_REVIEWS,
  averageRating: 4.9,
  totalReviewCount: 179,
};

function GoogleLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src={GOOGLE_LOGO_URL}
      alt="Google"
      width="28"
      height="28"
      className={className}
    />
  );
}

export default function GoogleReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const data = REVIEWS_DATA;

  const scrollReviews = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector<HTMLElement>("[data-review-card]");
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="mb-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#c49a52]">
            Google Reviews
          </p>
          <h2
            id="google-reviews-title"
            className="font-display text-4xl font-semibold leading-tight text-[#1a0e00] sm:text-5xl"
          >
            What Our Customers Say
          </h2>
        </div>
        <a
          href={GOOGLE_BUSINESS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Vaishno Temple Google Business Profile and reviews"
          className="flex items-center gap-3 self-start rounded-xl border border-stone-200 bg-white px-4 py-3 transition-colors hover:border-[#c49a52] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08] sm:self-auto"
          aria-live="polite"
        >
          <GoogleLogo className="h-7 w-7" />
          <div>
            {data.averageRating !== null ? (
              <>
                <p className="flex items-center gap-2 text-sm font-semibold text-[#1a0e00]">
                  {data.averageRating.toFixed(1)}
                  <span aria-hidden="true" className="tracking-wider text-[#fbbc04]">
                    ★★★★★
                  </span>
                </p>
                <p className="text-xs text-[#6d5a48]">
                  {data.totalReviewCount} Google reviews
                </p>
              </>
            ) : (
              <p className="text-sm font-medium text-[#514638]">
                Google reviews
              </p>
            )}
          </div>
        </a>
      </div>

      {data.reviews.length > 1 && (
        <div className="mb-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => scrollReviews(-1)}
            aria-label="Previous reviews"
            className="grid h-11 w-11 place-items-center rounded-full border border-stone-300 bg-white text-xl text-[#514638] transition-colors hover:border-[#c49a52] hover:text-[#a87523] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollReviews(1)}
            aria-label="Next reviews"
            className="grid h-11 w-11 place-items-center rounded-full border border-stone-300 bg-white text-xl text-[#514638] transition-colors hover:border-[#c49a52] hover:text-[#a87523] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08]"
          >
            →
          </button>
        </div>
      )}

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3"
        aria-label="Latest Google customer reviews"
      >
          {data.reviews.map((review) => {
            const name = review.reviewer?.isAnonymous
              ? "Google user"
              : review.reviewer?.displayName || "Google user";
            const rating = review.starRating
              ? STAR_VALUES[review.starRating]
              : 5;

            return (
              <article
                key={review.reviewId}
                data-review-card
                className="w-full flex-shrink-0 snap-start rounded-2xl border border-stone-100 bg-white p-6 shadow-[0_8px_28px_rgba(26,14,0,0.05)] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <div className="flex items-center gap-3">
                  <div className="relative grid h-12 w-12 flex-shrink-0 place-items-center overflow-hidden rounded-full bg-[#f3e7d5] font-semibold text-[#8a5a2c]">
                    {name.charAt(0).toUpperCase()}
                    {review.reviewer?.profilePhotoUrl && (
                      <img
                        src={review.reviewer.profilePhotoUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col items-start">
                    <p className="truncate font-semibold text-[#1a0e00]">
                      {name}
                    </p>
                    <span
                      role="img"
                      aria-label={`${rating} out of 5 stars`}
                      className="tracking-[0.08em] text-[#fbbc04]"
                    >
                      {"★".repeat(rating)}
                    </span>
                  </div>
                  <GoogleLogo className="h-7 w-7 flex-shrink-0" />
                </div>

                <p className="mt-4 min-h-32 whitespace-pre-line text-[15px] leading-6 text-[#29251f] line-clamp-5">
                  {review.comment || "This customer left a star rating without a written comment."}
                </p>

                {review.createTime && (
                  <time
                    className="mt-4 block text-xs text-[#8a7060]"
                    dateTime={review.createTime}
                  >
                    {new Intl.DateTimeFormat("en-IN", {
                      dateStyle: "medium",
                    }).format(new Date(review.createTime))}
                  </time>
                )}
                {review.sourceUrl && (
                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#765331] underline decoration-[#d9b78c] underline-offset-4 hover:text-[#e76c00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08]"
                  >
                    View Google profile <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            );
          })}
      </div>
    </>
  );
}
