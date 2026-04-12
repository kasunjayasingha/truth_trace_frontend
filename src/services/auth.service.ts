import { apiClient } from "./http/client";

export type LoginPayload = { email: string; password: string };
export type RegisterPayload = { email: string; password: string; name: string };

export const authService = {
  login: (payload: LoginPayload) =>
    apiClient<{ accessToken: string }>("/auth/login", { method: "POST", body: payload }),
  register: (payload: RegisterPayload) =>
    apiClient<{ accessToken: string }>("/auth/register", { method: "POST", body: payload }),
};
