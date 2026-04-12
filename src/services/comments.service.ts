import { apiClient } from "./http/client";

export const commentsService = {
  listForScam: (scamId: string) =>
    apiClient<unknown[]>(`/scams/${scamId}/comments`, { method: "GET" }),
  create: (scamId: string, body: { text: string }) =>
    apiClient<unknown>(`/scams/${scamId}/comments`, { method: "POST", body }),
};
