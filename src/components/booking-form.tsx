"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { daysBetween, som, todayISO } from "@/lib/format";
import type { Listing } from "@/lib/types";

export function BookingForm({ listing }: { listing: Listing }) {
  const router = useRouter();
  const { session, addBooking, ready } = useStore();

  const [from, setFrom] = useState(todayISO(2));
  const [to, setTo] = useState(todayISO(5));
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const days = daysBetween(from, to);
  const total = days * listing.pricePerDay;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (days <= 0) {
      setError("The end date has to come after the start date.");
      return;
    }
    if (!name.trim()) {
      setError("Add the name the owner should expect.");
      return;
    }
    setError("");

    addBooking({
      id: `b-${Date.now().toString(36)}`,
      listingId: listing.id,
      from,
      to,
      days,
      total,
      status: listing.instantBook ? "approved" : "requested",
      guestName: name.trim(),
      phone: session?.phone ?? "",
      createdAt: new Date().toISOString(),
    });
    router.push("/bookings");
  }

  if (!ready) {
    return <div className="h-80 border border-line bg-paper" />;
  }

  if (!session) {
    return (
      <div className="border border-line bg-paper p-6">
        <p className="text-xl font-semibold">{som(listing.pricePerDay)}</p>
        <p className="text-sm text-muted">a day</p>
        <p className="mt-5 text-sm leading-relaxed text-ink-soft">
          Sign in with a phone number to ask the owner for these dates.
        </p>
        <Link href="/login" className="btn btn-primary mt-5 w-full">
          Sign in to book
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-line bg-paper p-6">
      <p className="text-xl font-semibold">{som(listing.pricePerDay)}</p>
      <p className="text-sm text-muted">a day</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-muted">
            From
          </span>
          <input
            type="date"
            className="field"
            value={from}
            min={todayISO()}
            onChange={(e) => setFrom(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-muted">
            Until
          </span>
          <input
            type="date"
            className="field"
            value={to}
            min={from}
            onChange={(e) => setTo(e.target.value)}
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="mb-1.5 block text-xs font-semibold text-muted">
          Name the owner should expect
        </span>
        <input
          className="field"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Who is picking up the keys"
        />
      </label>

      {days > 0 && (
        <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">
              {som(listing.pricePerDay)} × {days}{" "}
              {days === 1 ? "day" : "days"}
            </dt>
            <dd>{som(total)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Deposit, returned after</dt>
            <dd>{som(listing.deposit)}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-2 font-semibold">
            <dt>Due on approval</dt>
            <dd>{som(total)}</dd>
          </div>
        </dl>
      )}

      {error && <p className="mt-4 text-sm text-clay">{error}</p>}

      <button type="submit" className="btn btn-primary mt-5 w-full">
        {listing.instantBook ? "Book these dates" : "Ask the owner"}
      </button>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        {listing.instantBook
          ? "This listing books instantly. You pay once, after confirmation."
          : `${listing.owner.name} replies ${listing.owner.responds}. Nothing is charged until the dates are approved.`}
      </p>
    </form>
  );
}
