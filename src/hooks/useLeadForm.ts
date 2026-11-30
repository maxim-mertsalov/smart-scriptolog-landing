"use client";

import { useState, useCallback } from "react";
import { leadsApiService } from "@/services/leads.service";
import { trackEvent } from "@/lib/analytics";
import type { LeadRequestPayload } from "@/types/cms";

export type FormStatus = "idle" | "submitting" | "success" | "error";

export function useLeadForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const submit = useCallback(async (payload: LeadRequestPayload) => {
    setStatus("submitting");
    setErrorMessage(null);

    const result = await leadsApiService.submitLead(payload);
    if (result.ok) {
      setStatus("success");
      // Track conversion in GA4 without PII
      trackEvent("generate_lead", {
        lead_source: payload.source,
        service_or_plan: payload.serviceOrPlan || "general",
        locale: payload.locale,
      });
      return true;
    }

    setStatus("error");
    setErrorMessage(result.error || "Помилка відправки. Спробуйте ще раз.");
    return false;
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  return {
    status,
    isSubmitting: status === "submitting",
    isSuccess: status === "success",
    isError: status === "error",
    errorMessage,
    submit,
    reset,
  };
}
