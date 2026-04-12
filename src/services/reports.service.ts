import { apiClient } from "./http/client";

export const reportsService = {
  createReport: (formData: FormData) =>
    apiClient<{ id: string }>("/reports", { method: "POST", body: formData }),
};
