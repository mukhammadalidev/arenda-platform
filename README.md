# Arenda

![Arenda](docs/cover.png)

A rental marketplace for Uzbekistan: homes and cars listed by the day, booked
through a request that the owner approves before anyone pays.

**Live demo:** https://arenda-two.vercel.app

This is a portfolio project, not a running business. The listings are invented,
the phone code is shown on screen instead of being sent by SMS, and no card is
ever charged. Everything else — filtering, the booking state machine, the admin
queue — works.

## What it does

- **Browse and filter.** Homes and cars across six cities, filtered by category,
  city and price band, sorted by price, rating or review count. Filtering runs on
  the server from the URL, so every result set is a shareable link.
- **Book by the day.** Pick dates, see the nightly rate, the deposit and the
  total before committing. Listings marked "books instantly" skip the approval
  step; the rest go to the owner first.
- **Follow the booking.** Requested → approved → paid → completed, with cancel
  and reject paths. The guest sees where their request stands at each step.
- **Admin queue.** A platform admin sees every booking, approves or rejects the
  pending ones, and gets a view of all listings.
- **Phone sign-in.** A four-digit code flow standing in for an SMS gateway, with
  two demo roles: someone renting, and a platform admin.

## Built with

| Piece | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16, App Router | Server-rendered filtering, static listing pages |
| Language | TypeScript | |
| Styling | Tailwind CSS v4 | Design tokens declared in `globals.css` |
| State | React context over `localStorage` | The demo needs no backend to be useful |
| Type | Anton + DM Sans, self-hosted | No build-time call to a font CDN |
| Cover art | Generated SVG | See below |

### No stock photos

Every listing cover is drawn in SVG from the listing's own seed, so a listing
always looks the same without shipping a single photograph. The motifs are a
pointed iwan arch and an eight-point girih lattice — the geometry on the portals
in Bukhara and Samarkand, which is also where the lapis and turquoise palette
comes from.

See `src/components/cover.tsx`.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

No environment variables, no database, no external services.

## Layout

```
src/
  app/
    page.tsx              landing
    listings/             browse + filters
    listings/[id]/        one listing, statically generated
    bookings/             the guest's requests
    admin/                every booking, approve or reject
    login/                phone-code sign-in
  components/             cover art, cards, filters, booking form
  lib/
    data.ts               seed listings
    store.tsx             session and bookings, persisted locally
    types.ts
```

## Licence

Code is MIT. The bundled typefaces are under the SIL Open Font Licence; their
licence files sit next to them in `src/fonts/`.
