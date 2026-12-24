"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { BriefPackage } from "@/lib/brief/schema";

/** Field values captured by the multi-step brief (/start) and footer form. Mirrors the zod schema. */
export interface BriefDraft {
  name: string;
  email: string;
  business: string;
  website: string;
  projectType: "" | "New website" | "Redesign" | "Online store" | "SEO" | "Content" | "Retainer";
  packages: BriefPackage[];
  timeline: string;
  budget: string;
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
      version: 2,
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ draft: state.draft, step: state.step }),
      // v1 → v2: single `package` string became a multi-select `packages` array.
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
        return {
          ...state,
          step: typeof state.step === "number" ? state.step : 0,
          draft: { ...emptyBriefDraft, ...rest, packages } as BriefDraft,
        } as never;
      },
      skipHydration: true,
    },
  ),
);
