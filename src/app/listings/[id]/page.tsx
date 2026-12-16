import Link from "next/link";
import { notFound } from "next/navigation";
import { LISTINGS, getListing } from "@/lib/data";
import { Cover } from "@/components/cover";
import { ListingCard } from "@/components/listing-card";
import { BookingForm } from "@/components/booking-form";
import { som } from "@/lib/format";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) return { title: "Listing not found — Arenda" };
  return {
    title: `${listing.title} — Arenda`,
    description: listing.summary,
  };
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) notFound();

  const nearby = LISTINGS.filter(
    (l) => l.city === listing.city && l.id !== listing.id,
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Link
        href={`/listings?category=${listing.category}`}
        className="text-sm font-semibold text-lapis hover:underline"
      >
        Back to {listing.category === "home" ? "homes" : "cars"}
      </Link>

      <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
        {listing.title}
      </h1>
      <p className="mt-3 text-muted">
        {listing.district}, {listing.city} · {listing.rating.toFixed(1)} from{" "}
        {listing.reviews} reviews
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div>
          <Cover
            seed={listing.seed}
            category={listing.category}
            detail="full"
            className="aspect-4/3 w-full border border-line"
          />

          <p className="mt-8 max-w-prose text-lg leading-relaxed">
            {listing.summary}
          </p>

          <h2 className="display mt-10 text-2xl">The details</h2>
          <dl className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {listing.specs.map((s) => (
              <div key={s.label} className="bg-paper p-4">
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="mt-1 text-lg font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="display mt-10 text-2xl">What comes with it</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {listing.amenities.map((a) => (
              <li
                key={a}
                className="border border-line bg-paper px-3 py-1.5 text-sm"
              >
                {a}
              </li>
            ))}
          </ul>

          <h2 className="display mt-10 text-2xl">Who you are renting from</h2>
          <div className="mt-4 border border-line bg-paper p-5">
            <p className="text-lg font-medium">{listing.owner.name}</p>
            <p className="mt-1 text-sm text-muted">
              Renting on Arenda since {listing.owner.since} · replies{" "}
              {listing.owner.responds}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              The deposit of {som(listing.deposit)} is held until the keys come
              back, then returned in full.
            </p>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <BookingForm listing={listing} />
        </div>
      </div>

      {nearby.length > 0 && (
        <section className="mt-20">
          <h2 className="display text-3xl">Also in {listing.city}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
