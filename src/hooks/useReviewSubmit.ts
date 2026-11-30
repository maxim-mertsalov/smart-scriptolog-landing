"use client";

import { useState, useCallback } from "react";
import { leadsApiService } from "@/services/leads.service";
import { trackEvent } from "@/lib/analytics";
import type { ReviewSubmitPayload } from "@/types/cms";
import type { FormStatus } from "./useLeadForm";

export function useReviewSubmit() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const submit = useCallback(async (payload: ReviewSubmitPayload) => {
    setStatus("submitting");
    setErrorMessage(null);

    const result = await leadsApiService.submitReview(payload);
    if (result.ok) {
      setStatus("success");
      trackEvent("review_submitted", {
        rating: payload.rating,
        locale: payload.locale,
      });
      return true;
    }

    setStatus("error");
    setErrorMessage(result.error || "Не вдалося надіслати відгук.");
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
