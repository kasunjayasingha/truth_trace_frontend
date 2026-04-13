import { apiClient } from "./http/client";

export const adminService = {
  getDashboard: () => apiClient<unknown>("/admin/dashboard", { method: "GET" }),
};

