"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useStore } from "@/lib/store";

const NAV = [
  { href: "/listings?category=home", label: "Homes", category: "home" },
  { href: "/listings?category=car", label: "Cars", category: "car" },
  { href: "/bookings", label: "Bookings", path: "/bookings" },
];

export function SiteHeader() {
  return (
    <Suspense fallback={<HeaderShell />}>
      <HeaderInner />
    </Suspense>
  );
}

function HeaderShell() {
  return <header className="h-16 border-b border-line bg-sand" />;
}

function HeaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const { session, signOut, ready } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-sand/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <Mark />
          <span className="display text-xl tracking-tight">Arenda</span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          {NAV.map((item) => {
            const active = item.path
              ? pathname === item.path
              : pathname === "/listings" && category === item.category;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-tile px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sand-deep text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {ready && session?.role === "admin" && (
            <Link
              href="/admin"
              className={`rounded-tile px-3 py-1.5 text-sm font-medium ${
                pathname === "/admin"
                  ? "bg-ink text-paper"
                  : "text-muted hover:text-ink"
              }`}
            >
              Admin
            </Link>
          )}
          {ready && session ? (
            <>
              <span className="hidden text-sm text-muted md:inline">
                {session.name}
              </span>
              <button onClick={signOut} className="btn btn-ghost">
                Sign out
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <rect width="26" height="26" rx="2" fill="#17547f" />
      <path
        d="M7 20V12.5Q7 8.4 13 6.2Q19 8.4 19 12.5V20Z"
        fill="none"
        stroke="#f4efe6"
        strokeWidth="1.8"
      />
      <path d="M11 20v-4.2q0-1.6 2-2.3 2 .7 2 2.3V20Z" fill="#2a9d9a" />
    </svg>
  );
}
