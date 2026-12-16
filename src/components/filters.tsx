"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CITIES, PRICE_BANDS } from "@/lib/data";

export function Filters() {
  const router = useRouter();
  const params = useSearchParams();

  const category = params.get("category") ?? "";
  const city = params.get("city") ?? "";
  const price = params.get("price") ?? "any";
  const sort = params.get("sort") ?? "popular";

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (!value || value === "any" || value === "popular") next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.push(qs ? `/listings?${qs}` : "/listings");
  }

  const active = Boolean(category || city || params.get("price") || params.get("sort"));

  return (
    <div className="grid gap-3 border border-line bg-paper p-4 sm:grid-cols-2 lg:grid-cols-4">
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-muted">
          Renting
        </span>
        <select
          className="field"
          value={category}
          onChange={(e) => update("category", e.target.value)}
        >
          <option value="">Homes and cars</option>
          <option value="home">Homes only</option>
          <option value="car">Cars only</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-muted">
          City
        </span>
        <select
          className="field"
          value={city}
          onChange={(e) => update("city", e.target.value)}
        >
          <option value="">Anywhere</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-muted">
          Price a day
        </span>
        <select
          className="field"
          value={price}
          onChange={(e) => update("price", e.target.value)}
        >
          {PRICE_BANDS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-muted">
          Sort by
        </span>
        <select
          className="field"
          value={sort}
          onChange={(e) => update("sort", e.target.value)}
        >
          <option value="popular">Most reviewed</option>
          <option value="price-asc">Cheapest first</option>
          <option value="price-desc">Dearest first</option>
          <option value="rating">Highest rated</option>
        </select>
      </label>

      {active && (
        <div className="sm:col-span-2 lg:col-span-4">
          <button
            onClick={() => router.push("/listings")}
            className="text-sm font-semibold text-lapis hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
