"use client";

import { useCallback, useState } from "react";
import { reportsService } from "@/services/reports.service";
import type { ReportScamPayload } from "../types/report.types";

export function useReportScam() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (payload: ReportScamPayload) => {
    setPending(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.set("category", payload.category);
      formData.set("description", payload.description);
      formData.set("contactValue", payload.contactValue);
      formData.set("contactType", payload.contactType);
      if (payload.evidence) {
        formData.set("evidence", payload.evidence);
      }
      await reportsService.createReport(formData);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      throw e;
    } finally {
      setPending(false);
    }
  }, []);

  return { submit, pending, error, setError };
}
