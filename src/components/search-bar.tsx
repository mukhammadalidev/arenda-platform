"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CITIES } from "@/lib/data";
import type { Category } from "@/lib/types";

export function SearchBar() {
  const router = useRouter();
  const [category, setCategory] = useState<Category>("home");
  const [city, setCity] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({ category });
    if (city) params.set("city", city);
    router.push(`/listings?${params.toString()}`);
  }

  return (
    <form onSubmit={submit} className="border border-line bg-paper p-2">
      <div className="flex gap-1 p-1">
        {(["home", "car"] as Category[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`flex-1 rounded-tile px-3 py-2 text-sm font-semibold transition-colors ${
              category === c
                ? "bg-ink text-paper"
                : "text-muted hover:text-ink"
            }`}
          >
            {c === "home" ? "A place to stay" : "A car to drive"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 p-1 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">City</span>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="field"
          >
            <option value="">Anywhere in Uzbekistan</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-primary sm:px-8">
          Search
        </button>
      </div>
    </form>
  );
}
