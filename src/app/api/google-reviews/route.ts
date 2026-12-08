import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface GoogleReview {
  reviewId: string;
  reviewer?: {
    displayName?: string;
    profilePhotoUrl?: string;
    isAnonymous?: boolean;
  };
  starRating?: "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";
  comment?: string;
  createTime?: string;
}

interface GoogleReviewsResponse {
  reviews?: GoogleReview[];
  averageRating?: number;
  totalReviewCount?: number;
}

export async function GET() {
  const clientId = process.env.GOOGLE_BUSINESS_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_BUSINESS_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_BUSINESS_REFRESH_TOKEN;
  const locationResource = process.env.GOOGLE_BUSINESS_LOCATION_RESOURCE;

  if (!clientId || !clientSecret || !refreshToken || !locationResource) {
    return NextResponse.json(
      { error: "Google Business Profile API is not configured." },
      { status: 503 },
    );
  }

  if (!/^accounts\/[^/]+\/locations\/[^/]+$/.test(locationResource)) {
    return NextResponse.json(
      { error: "Google Business Profile location resource is misconfigured." },
      { status: 500 },
    );
  }

  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });

  if (!tokenResponse.ok) {
    return NextResponse.json(
      { error: "Google Business Profile authorization failed." },
      { status: 502 },
    );
  }

  const tokenData = (await tokenResponse.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    return NextResponse.json(
      { error: "Google Business Profile did not return an access token." },
      { status: 502 },
    );
  }

  const reviewsUrl = new URL(
    `https://mybusiness.googleapis.com/v4/${locationResource}/reviews`,
  );
  reviewsUrl.searchParams.set("pageSize", "10");
  reviewsUrl.searchParams.set("orderBy", "updateTime desc");

  const reviewsResponse = await fetch(reviewsUrl, {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
    next: { revalidate: 3600 },
  });

  if (!reviewsResponse.ok) {
    return NextResponse.json(
      {
        error:
          "Google reviews could not be loaded. Check Business Profile API access and location settings.",
      },
      { status: 502 },
    );
  }

  const reviewsData =
    (await reviewsResponse.json()) as GoogleReviewsResponse;

  return NextResponse.json(
    {
      reviews: (reviewsData.reviews || []).slice(0, 10),
      averageRating: reviewsData.averageRating ?? null,
      totalReviewCount: reviewsData.totalReviewCount ?? 0,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
