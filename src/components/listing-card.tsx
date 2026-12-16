import Link from "next/link";
import { Cover } from "./cover";
import { somShort } from "@/lib/format";
import type { Listing } from "@/lib/types";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group block border border-line bg-paper transition-colors hover:border-line-strong"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Cover
          seed={listing.seed}
          category={listing.category}
          className="h-full w-full"
        />
        {listing.instantBook && (
          <span className="absolute left-3 top-3 bg-paper px-2 py-1 text-2xs font-semibold text-ink">
            Books instantly
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm text-muted">
            {listing.district}, {listing.city}
          </p>
          <p className="shrink-0 text-sm text-muted">
            {listing.rating.toFixed(1)}{" "}
            <span className="text-line-strong">({listing.reviews})</span>
          </p>
        </div>

        <h3 className="mt-1 text-lg leading-snug font-medium group-hover:underline decoration-turquoise decoration-2 underline-offset-2">
          {listing.title}
        </h3>

        <p className="mt-3 text-sm">
          <span className="font-semibold">{somShort(listing.pricePerDay)}</span>
          <span className="text-muted"> a day</span>
        </p>
      </div>
    </Link>
  );
}
