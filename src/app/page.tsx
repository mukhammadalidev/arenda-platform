import Link from "next/link";
import { LISTINGS, CITIES } from "@/lib/data";
import { ListingCard } from "@/components/listing-card";
import { SearchBar } from "@/components/search-bar";
import { Cover } from "@/components/cover";
import { FLOW } from "@/components/status";
import { somShort } from "@/lib/format";

export default function HomePage() {
  const featured = LISTINGS.filter((l) => l.rating >= 4.7).slice(0, 6);
  const hero = LISTINGS.find((l) => l.slug === "courtyard-house-old-bukhara")!;

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-16 lg:py-20">
          <div className="flex flex-col justify-center">
            <h1 className="display text-5xl sm:text-6xl">
              Somewhere to stay.
              <br />
              Something to drive.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              Rent by the day in Toshkent, Samarqand, Buxoro and three more
              cities. Ask the owner, agree the dates, pay once it is approved.
            </p>

            <div className="mt-8 max-w-xl">
              <SearchBar />
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-sm text-muted">Listings</dt>
                <dd className="display text-3xl">{LISTINGS.length}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Cities</dt>
                <dd className="display text-3xl">{CITIES.length}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">From</dt>
                <dd className="display text-3xl">
                  {somShort(Math.min(...LISTINGS.map((l) => l.pricePerDay)))}
                </dd>
              </div>
            </dl>
          </div>

          {/* The most characteristic thing here is a listing, so the hero
              shows one rather than an abstract illustration. */}
          <Link
            href={`/listings/${hero.slug}`}
            className="group relative block self-center border border-line bg-paper"
          >
            <Cover
              seed={hero.seed}
              category={hero.category}
              detail="full"
              className="aspect-4/3 w-full"
            />
            <div className="p-5">
              <p className="text-sm text-muted">
                {hero.district}, {hero.city}
              </p>
              <p className="mt-1 text-xl leading-snug font-medium group-hover:underline decoration-turquoise decoration-2 underline-offset-2">
                {hero.title}
              </p>
              <p className="mt-3 text-sm">
                <span className="font-semibold">
                  {somShort(hero.pricePerDay)}
                </span>
                <span className="text-muted"> a day · {hero.rating} ({hero.reviews} reviews)</span>
              </p>
            </div>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-3xl">Booked most often</h2>
          <Link
            href="/listings"
            className="text-sm font-semibold text-lapis hover:underline"
          >
            See all {LISTINGS.length} listings
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="display text-3xl">How a booking moves</h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            Owners approve each request by hand unless the listing books
            instantly. You are never charged before approval.
          </p>

          <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {FLOW.map((step, i) => (
              <li key={step.id} className="bg-paper p-6">
                <p className="display text-4xl text-line-strong">{i + 1}</p>
                <p className="mt-3 font-semibold">{step.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {step.note}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="display text-3xl">Where people rent</h2>
        <ul className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((city) => {
            const count = LISTINGS.filter((l) => l.city === city).length;
            return (
              <li key={city} className="bg-sand">
                <Link
                  href={`/listings?city=${encodeURIComponent(city)}`}
                  className="flex items-baseline justify-between p-5 transition-colors hover:bg-sand-deep"
                >
                  <span className="text-lg font-medium">{city}</span>
                  <span className="text-sm text-muted">
                    {count} {count === 1 ? "listing" : "listings"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
