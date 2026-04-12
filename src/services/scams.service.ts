import { apiClient } from "./http/client";

export const scamsService = {
  getById: (id: string) => apiClient<unknown>(`/scams/${id}`, { method: "GET" }),
};
