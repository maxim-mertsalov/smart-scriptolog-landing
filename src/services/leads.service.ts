"use client";

import type { LeadRequestPayload, ReviewSubmitPayload } from "@/types/cms";

export interface ApiResult {
  ok: boolean;
  message?: string;
  error?: string;
}

/**
 * Client-side API service so React components never invoke raw `fetch` directly.
 */
export const leadsApiService = {
  async submitLead(payload: LeadRequestPayload): Promise<ApiResult> {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as ApiResult;
    if (!res.ok) {
      return {
        ok: false,
        error: data.error || "Не вдалося надіслати заявку. Спробуйте ще раз.",
      };
    }

    return { ok: true, message: data.message };
  },

  async submitReview(payload: ReviewSubmitPayload): Promise<ApiResult> {
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as ApiResult;
    if (!res.ok) {
      return {
        ok: false,
        error: data.error || "Не вдалося надіслати відгук. Спробуйте ще раз.",
      };
    }

    return { ok: true, message: data.message };
  },
};
