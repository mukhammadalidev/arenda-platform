import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="display text-2xl">Arenda</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Homes and cars for rent in six Uzbek cities, booked by the day.
            </p>
          </div>

          <div className="text-sm">
            <p className="font-semibold">Browse</p>
            <ul className="mt-3 space-y-2 text-muted">
              <li>
                <Link href="/listings?category=home" className="hover:text-ink">
                  Homes
                </Link>
              </li>
              <li>
                <Link href="/listings?category=car" className="hover:text-ink">
                  Cars
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-ink">
                  Your bookings
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-sm">
            <p className="font-semibold">About this build</p>
            <p className="mt-3 leading-relaxed text-muted">
              A portfolio demo. Listings are invented, the phone code is not
              sent by SMS, and no card is ever charged.
            </p>
          </div>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-xs text-muted">
          Built with Next.js and TypeScript. Cover art generated in SVG from
          each listing&rsquo;s seed.
        </p>
      </div>
    </footer>
  );
}
