import { apiClient } from "./http/client";

export type VoteValue = "scam" | "not_scam";

export const votesService = {
  cast: (scamId: string, value: VoteValue) =>
    apiClient<unknown>(`/scams/${scamId}/votes`, { method: "POST", body: { value } }),
};
