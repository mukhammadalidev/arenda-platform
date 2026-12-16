import { Suspense } from "react";
import Link from "next/link";
import { LISTINGS, PRICE_BANDS } from "@/lib/data";
import { ListingCard } from "@/components/listing-card";
import { Filters } from "@/components/filters";
import type { Listing } from "@/lib/types";

type Search = Promise<{ [key: string]: string | string[] | undefined }>;

function one(v: string | string[] | undefined): string {
  return Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
}

function apply(params: Record<string, string>): Listing[] {
  let out = [...LISTINGS];

  if (params.category === "home" || params.category === "car") {
    out = out.filter((l) => l.category === params.category);
  }
  if (params.city) {
    out = out.filter((l) => l.city === params.city);
  }
  const band = PRICE_BANDS.find((b) => b.id === params.price);
  if (band && band.id !== "any") {
    out = out.filter(
      (l) => l.pricePerDay >= band.min && l.pricePerDay < band.max,
    );
  }

  switch (params.sort) {
    case "price-asc":
      out.sort((a, b) => a.pricePerDay - b.pricePerDay);
      break;
    case "price-desc":
      out.sort((a, b) => b.pricePerDay - a.pricePerDay);
      break;
    case "rating":
      out.sort((a, b) => b.rating - a.rating);
      break;
    default:
      out.sort((a, b) => b.reviews - a.reviews);
  }

  return out;
}

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Search;
}) {
  const sp = await searchParams;
  const params = {
    category: one(sp.category),
    city: one(sp.city),
    price: one(sp.price),
    sort: one(sp.sort),
  };

  const results = apply(params);

  const heading =
    params.category === "home"
      ? "Homes"
      : params.category === "car"
        ? "Cars"
        : "Everything for rent";

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="display text-4xl">
        {heading}
        {params.city ? ` in ${params.city}` : ""}
      </h1>
      <p className="mt-2 text-muted">
        {results.length} {results.length === 1 ? "listing" : "listings"}
      </p>

      <div className="mt-8">
        <Suspense
          fallback={<div className="h-28 border border-line bg-paper" />}
        >
          <Filters />
        </Suspense>
      </div>

      {results.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-line bg-paper p-10 text-center">
          <p className="text-lg font-medium">Nothing matches those filters</p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Widen the price range, or look in another city — Toshkent and
            Samarqand have the most listings.
          </p>
          <Link href="/listings" className="btn btn-primary mt-6">
            Show everything
          </Link>
        </div>
      )}
    </div>
  );
}
