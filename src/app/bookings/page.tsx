"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { getListingById } from "@/lib/data";
import { som, shortDate } from "@/lib/format";
import { StatusBadge, StatusFlow } from "@/components/status";
import { Cover } from "@/components/cover";

export default function BookingsPage() {
  const { bookings, session, setStatus, ready } = useStore();

  if (!ready) {
    return <div className="mx-auto max-w-4xl px-5 py-16" />;
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md px-5 py-20 text-center">
        <h1 className="display text-4xl">Your bookings</h1>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-ink-soft">
          Sign in with your phone number to see the dates you have asked for.
        </p>
        <Link href="/login" className="btn btn-primary mt-6">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <h1 className="display text-4xl">Your bookings</h1>
      <p className="mt-2 text-muted">
        Signed in as {session.name} · {session.phone}
      </p>

      {bookings.length === 0 ? (
        <div className="mt-10 border border-line bg-paper p-10 text-center">
          <p className="text-lg font-medium">No bookings yet</p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Find a place or a car, pick your dates, and the request will show up
            here.
          </p>
          <Link href="/listings" className="btn btn-primary mt-6">
            Browse listings
          </Link>
        </div>
      ) : (
        <ul className="mt-10 space-y-5">
          {bookings.map((b) => {
            const listing = getListingById(b.listingId);
            if (!listing) return null;
            return (
              <li key={b.id} className="border border-line bg-paper">
                <div className="flex flex-col gap-5 p-5 sm:flex-row">
                  <Link
                    href={`/listings/${listing.slug}`}
                    className="shrink-0 sm:w-44"
                  >
                    <Cover
                      seed={listing.seed}
                      category={listing.category}
                      className="aspect-4/3 w-full border border-line"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/listings/${listing.slug}`}
                          className="text-lg font-medium hover:underline decoration-turquoise decoration-2 underline-offset-2"
                        >
                          {listing.title}
                        </Link>
                        <p className="mt-0.5 text-sm text-muted">
                          {shortDate(b.from)} – {shortDate(b.to)} · {b.days}{" "}
                          {b.days === 1 ? "day" : "days"} · {som(b.total)}
                        </p>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>

                    <div className="mt-5">
                      <StatusFlow status={b.status} />
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {b.status === "approved" && (
                        <button
                          onClick={() => setStatus(b.id, "paid")}
                          className="btn btn-primary"
                        >
                          Pay {som(b.total)}
                        </button>
                      )}
                      {b.status === "paid" && (
                        <button
                          onClick={() => setStatus(b.id, "completed")}
                          className="btn btn-ghost"
                        >
                          Mark the stay finished
                        </button>
                      )}
                      {(b.status === "requested" ||
                        b.status === "approved") && (
                        <button
                          onClick={() => setStatus(b.id, "cancelled")}
                          className="btn btn-ghost"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
