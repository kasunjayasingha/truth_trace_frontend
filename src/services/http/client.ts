import { env } from "@/lib/env";
import { getAccessToken } from "@/lib/auth/token";
import { ApiError, parseErrorBody } from "./errors";

type Json = Record<string, unknown> | unknown[] | string | number | boolean | null;

export type RequestOptions = Omit<RequestInit, "body"> & {
  body?: Json | FormData;
};

function buildUrl(path: string): string {
  const base = env.apiBaseUrl.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export async function apiClient<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { body, headers: initHeaders, ...rest } = options;
  const headers = new Headers(initHeaders);

  const token = getAccessToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let finalBody: BodyInit | undefined;
  if (body instanceof FormData) {
    finalBody = body;
  } else if (body !== undefined) {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    finalBody = JSON.stringify(body);
  }

  const response = await fetch(buildUrl(path), {
    ...rest,
    headers,
    body: finalBody,
  });

  if (!response.ok) {
    const errBody = await parseErrorBody(response);
    throw new ApiError(response.statusText || "Request failed", response.status, errBody);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await response.json()) as T;
  }

  return (await response.text()) as T;
}
