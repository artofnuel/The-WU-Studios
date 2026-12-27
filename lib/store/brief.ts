"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { normalizeBudgetTier, type BriefPackage, type BudgetTier } from "@/lib/brief/schema";

/** Field values captured by the multi-step brief (/start) and footer form. Mirrors the zod schema. */
export interface BriefDraft {
  name: string;
  email: string;
  business: string;
  website: string;
  projectType: "" | "New website" | "Redesign" | "Online store" | "SEO" | "Content" | "Retainer";
  packages: BriefPackage[];
  timeline: string;
  /** Canonical budget tier — displayed in the visitor's selected currency. */
  budget: BudgetTier | "";
  goals: string;
}

export const emptyBriefDraft: BriefDraft = {
  name: "",
  email: "",
  business: "",
  website: "",
  projectType: "",
  packages: [],
  timeline: "",
  budget: "",
  goals: "",
};

interface BriefState {
  draft: BriefDraft;
  /** 0-based step index (4 steps: You → Project → Scope → Send) */
  step: number;
  /** Set when the brief has been accepted by /api/brief */
  submittedId: string | null;

  setField: <K extends keyof BriefDraft>(key: K, value: BriefDraft[K]) => void;
  patchDraft: (patch: Partial<BriefDraft>) => void;
  setStep: (step: number) => void;
  setSubmittedId: (id: string | null) => void;
  reset: () => void;
}

/**
 * Brief draft — persisted to sessionStorage so an accidental refresh or a trip to
 * the pricing section doesn't lose answers. PII stays in the browser tab only;
 * it is cleared after a successful submit.
 */
export const useBriefStore = create<BriefState>()(
  persist(
    (set) => ({
      draft: emptyBriefDraft,
      step: 0,
      submittedId: null,

      setField: (key, value) => set((state) => ({ draft: { ...state.draft, [key]: value } })),
      patchDraft: (patch) => set((state) => ({ draft: { ...state.draft, ...patch } })),
      setStep: (step) => set({ step }),
      setSubmittedId: (id) => set({ submittedId: id }),
      reset: () => set({ draft: emptyBriefDraft, step: 0, submittedId: null }),
    }),
    {
      name: "wu-brief-draft",
      version: 3,
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ draft: state.draft, step: state.step }),
      // v1 → v2: single `package` string became a multi-select `packages` array.
      // v2 → v3: combined budget labels became canonical tiers (currency is separate).
      migrate: (persisted) => {
        const state = (persisted ?? {}) as { draft?: Record<string, unknown>; step?: number };
        const raw = state.draft ?? {};
        const legacyPackage = typeof raw.package === "string" ? raw.package : "";
        const { package: _legacy, ...rest } = raw;
        void _legacy;
        const packages = Array.isArray(raw.packages)
          ? raw.packages.filter((value): value is BriefPackage => typeof value === "string")
          : legacyPackage
            ? ([legacyPackage] as BriefPackage[])
            : [];
        const budget = normalizeBudgetTier(typeof raw.budget === "string" ? raw.budget : "");
        return {
          ...state,
          step: typeof state.step === "number" ? state.step : 0,
          draft: { ...emptyBriefDraft, ...rest, packages, budget } as BriefDraft,
        } as never;
      },
      skipHydration: true,
    },
  ),
);
