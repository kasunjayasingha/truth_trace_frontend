import { apiClient } from "./http/client";

export type SearchParams = { q: string; type?: "phone" | "email" | "url" };

export const searchService = {
  search: (params: SearchParams) => {
    const sp = new URLSearchParams({ q: params.q });
    if (params.type) sp.set("type", params.type);
    return apiClient<unknown>(`/scams/search?${sp.toString()}`, { method: "GET" });
  },
};
