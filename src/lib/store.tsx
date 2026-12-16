"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Booking, BookingStatus, Role } from "./types";

/*
  This demo keeps its state in the browser. Nothing is sent anywhere, so the
  phone step is a stand-in for an SMS gateway and the card step never touches
  a card. Both are marked as demo in the interface so nobody is misled.
*/

const KEY = "arenda.state.v1";

type Session = { role: Role; name: string; phone: string } | null;

type State = { session: Session; bookings: Booking[] };

type Store = State & {
  ready: boolean;
  signIn: (phone: string, role: Exclude<Role, "guest">) => void;
  signOut: () => void;
  addBooking: (b: Booking) => void;
  setStatus: (id: string, status: BookingStatus) => void;
  reset: () => void;
};

const StoreContext = createContext<Store | null>(null);

const EMPTY: State = { session: null, bookings: [] };

function read(): State {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as State;
    return {
      session: parsed.session ?? null,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
    };
  } catch {
    return EMPTY;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(read());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage can be full or blocked; the demo still works in memory */
    }
  }, [state, ready]);

  const signIn = useCallback((phone: string, role: Exclude<Role, "guest">) => {
    const last4 = phone.replace(/\D/g, "").slice(-4);
    setState((s) => ({
      ...s,
      session: {
        role,
        phone,
        name: role === "admin" ? "Platform admin" : `Guest ${last4}`,
      },
    }));
  }, []);

  const signOut = useCallback(() => {
    setState((s) => ({ ...s, session: null }));
  }, []);

  const addBooking = useCallback((b: Booking) => {
    setState((s) => ({ ...s, bookings: [b, ...s.bookings] }));
  }, []);

  const setStatus = useCallback((id: string, status: BookingStatus) => {
    setState((s) => ({
      ...s,
      bookings: s.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
    }));
  }, []);

  const reset = useCallback(() => setState(EMPTY), []);

  const value = useMemo(
    () => ({ ...state, ready, signIn, signOut, addBooking, setStatus, reset }),
    [state, ready, signIn, signOut, addBooking, setStatus, reset],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
