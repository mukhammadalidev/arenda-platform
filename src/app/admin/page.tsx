"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { LISTINGS, getListingById } from "@/lib/data";
import { som, somShort, shortDate } from "@/lib/format";
import { StatusBadge } from "@/components/status";

export default function AdminPage() {
  const { session, bookings, setStatus, ready } = useStore();

  if (!ready) return <div className="mx-auto max-w-6xl px-5 py-16" />;

  if (session?.role !== "admin") {
    return (
      <div className="mx-auto max-w-md px-5 py-20 text-center">
        <h1 className="display text-4xl">Admin only</h1>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-ink-soft">
          This page is for platform admins. Sign in again and choose
          &ldquo;Platform admin&rdquo; to look around.
        </p>
        <Link href="/login" className="btn btn-primary mt-6">
          Sign in as admin
        </Link>
      </div>
    );
  }

  const pending = bookings.filter((b) => b.status === "requested");
  const earning = bookings
    .filter((b) => b.status === "paid" || b.status === "completed")
    .reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="display text-4xl">Admin</h1>
      <p className="mt-2 text-muted">
        Every booking on the platform, and the listings behind them.
      </p>

      <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-4">
        {[
          { label: "Listings", value: String(LISTINGS.length) },
          { label: "Bookings", value: String(bookings.length) },
          { label: "Waiting on you", value: String(pending.length) },
          { label: "Taken", value: somShort(earning) },
        ].map((s) => (
          <div key={s.label} className="bg-paper p-5">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="display mt-1 text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="display mt-14 text-2xl">Requests</h2>
      {bookings.length === 0 ? (
        <p className="mt-4 border border-line bg-paper p-8 text-center text-sm text-muted">
          No bookings yet. Make one from a listing and it will appear here.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto border border-line bg-paper">
          <table className="w-full min-w-[42rem] text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="p-4 font-semibold">Listing</th>
                <th className="p-4 font-semibold">Guest</th>
                <th className="p-4 font-semibold">Dates</th>
                <th className="p-4 font-semibold">Total</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Decision</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => {
                const listing = getListingById(b.listingId);
                return (
                  <tr key={b.id} className="border-b border-line last:border-0">
                    <td className="max-w-56 p-4">
                      {listing ? (
                        <Link
                          href={`/listings/${listing.slug}`}
                          className="hover:underline"
                        >
                          {listing.title}
                        </Link>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="p-4">
                      {b.guestName}
                      <span className="block text-xs text-muted">{b.phone}</span>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      {shortDate(b.from)} – {shortDate(b.to)}
                    </td>
                    <td className="p-4 whitespace-nowrap">{som(b.total)}</td>
                    <td className="p-4">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="p-4">
                      {b.status === "requested" ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => setStatus(b.id, "approved")}
                            className="btn btn-primary px-3 py-1.5"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => setStatus(b.id, "rejected")}
                            className="btn btn-ghost px-3 py-1.5"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-muted">Done</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="display mt-14 text-2xl">Listings</h2>
      <div className="mt-4 overflow-x-auto border border-line bg-paper">
        <table className="w-full min-w-[42rem] text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="p-4 font-semibold">Title</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold">City</th>
              <th className="p-4 font-semibold">A day</th>
              <th className="p-4 font-semibold">Rating</th>
              <th className="p-4 font-semibold">Booking</th>
            </tr>
          </thead>
          <tbody>
            {LISTINGS.map((l) => (
              <tr key={l.id} className="border-b border-line last:border-0">
                <td className="max-w-64 p-4">
                  <Link href={`/listings/${l.slug}`} className="hover:underline">
                    {l.title}
                  </Link>
                </td>
                <td className="p-4">{l.category === "home" ? "Home" : "Car"}</td>
                <td className="p-4">{l.city}</td>
                <td className="p-4 whitespace-nowrap">{som(l.pricePerDay)}</td>
                <td className="p-4">
                  {l.rating.toFixed(1)}{" "}
                  <span className="text-muted">({l.reviews})</span>
                </td>
                <td className="p-4">
                  {l.instantBook ? "Instant" : "On approval"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
