"use client";

import { create } from "zustand";

import { currencyFromClientHints, isCurrency, type Currency } from "@/lib/brief/schema";

const STORAGE_KEY = "wu-budget-currency";

interface CurrencyState {
  /** Always a valid currency so SSR and the first client render agree (USD). */
  currency: Currency;
  /** True once the visitor has picked a currency explicitly; stored locally. */
  manual: boolean;
  initialize: () => Promise<void>;
  setCurrency: (currency: Currency) => void;
}

let initPromise: Promise<void> | null = null;

/**
 * Budget currency preference shared by the /start form and the footer form.
 * Resolution order: saved manual choice → platform geo header (`/api/geo`) →
 * browser time zone / locale hints → USD.
 */
export const useCurrencyStore = create<CurrencyState>((set, get) => ({
  currency: "USD",
  manual: false,

  initialize: () => {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      if (typeof window === "undefined") return;

      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (isCurrency(stored)) {
          set({ currency: stored, manual: true });
          return;
        }
      } catch {
        // Storage blocked — continue with detection.
      }

      let detected: Currency | null = null;
      try {
        const response = await fetch("/api/geo", { cache: "no-store" });
        if (response.ok) {
          const data = (await response.json()) as { currency?: unknown };
          if (isCurrency(data.currency)) detected = data.currency;
        }
      } catch {
        // Network/blocked request — fall back to browser hints below.
      }

      // A click on the switcher while /api/geo was in flight wins.
      if (get().manual) return;

      if (!detected) {
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const locale = navigator.languages?.[0] ?? navigator.language;
        detected = currencyFromClientHints({ timeZone, locale });
      }
      set({ currency: detected });
    })();
    return initPromise;
  },

  setCurrency: (currency) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // Private mode / storage disabled — selection still applies for this visit.
    }
    set({ currency, manual: true });
  },
}));
