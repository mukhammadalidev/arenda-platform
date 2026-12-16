"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useStore();

  const [step, setStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("+998 ");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState("");
  const [role, setRole] = useState<Exclude<Role, "guest">>("renter");
  const [error, setError] = useState("");

  function sendCode(e: React.FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 12) {
      setError("Enter the full number, including the +998 country code.");
      return;
    }
    setError("");
    // A real build would hand this to an SMS gateway. Here it is shown
    // on screen instead, so the flow can be tried without a phone.
    setSent(String(Math.floor(1000 + Math.random() * 9000)));
    setStep("code");
  }

  function verify(e: React.FormEvent) {
    e.preventDefault();
    if (code.trim() !== sent) {
      setError("That code does not match. Check the four digits above.");
      return;
    }
    signIn(phone.trim(), role);
    router.push(role === "admin" ? "/admin" : "/bookings");
  }

  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <h1 className="display text-4xl">Sign in</h1>
      <p className="mt-3 leading-relaxed text-ink-soft">
        Arenda uses your phone number — there is no password to forget.
      </p>

      <div className="mt-6 border-l-2 border-clay bg-clay-soft p-4 text-sm leading-relaxed text-ink">
        This is a portfolio demo. No SMS is sent: the code appears on this page
        after you ask for it.
      </div>

      {step === "phone" ? (
        <form onSubmit={sendCode} className="mt-8 border border-line bg-paper p-6">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-muted">
              Phone number
            </span>
            <input
              className="field"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
              inputMode="tel"
            />
          </label>

          <fieldset className="mt-5">
            <legend className="mb-2 text-xs font-semibold text-muted">
              Sign in as
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {(["renter", "admin"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  aria-pressed={role === r}
                  className={`rounded-tile border px-3 py-2.5 text-sm font-semibold transition-colors ${
                    role === r
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {r === "renter" ? "Someone renting" : "Platform admin"}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Admins see every booking and can approve or reject requests.
            </p>
          </fieldset>

          {error && <p className="mt-4 text-sm text-clay">{error}</p>}

          <button type="submit" className="btn btn-primary mt-6 w-full">
            Send the code
          </button>
        </form>
      ) : (
        <form onSubmit={verify} className="mt-8 border border-line bg-paper p-6">
          <p className="text-sm text-muted">Code sent to</p>
          <p className="text-lg font-medium">{phone}</p>

          <p className="mt-4 bg-sand-deep p-3 text-sm">
            Your code is{" "}
            <span className="font-semibold tracking-widest">{sent}</span>
          </p>

          <label className="mt-5 block">
            <span className="mb-1.5 block text-xs font-semibold text-muted">
              Four-digit code
            </span>
            <input
              className="field tracking-[0.4em]"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              inputMode="numeric"
              maxLength={4}
              placeholder="0000"
            />
          </label>

          {error && <p className="mt-4 text-sm text-clay">{error}</p>}

          <button type="submit" className="btn btn-primary mt-6 w-full">
            Confirm
          </button>
          <button
            type="button"
            onClick={() => {
              setStep("phone");
              setCode("");
              setError("");
            }}
            className="btn btn-ghost mt-2 w-full"
          >
            Use a different number
          </button>
        </form>
      )}
    </div>
  );
}
