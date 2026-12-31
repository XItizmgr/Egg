const API =
  import.meta.env.VITE_API_URL?.replace(/\/+$/, "") ||
  (import.meta.env.DEV ? "http://127.0.0.1:8000" : "https://egg-drab.vercel.app");

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export async function apiFetch<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API) {
    throw new Error("The API URL is not configured. Set VITE_API_URL in the frontend deployment.");
  }

  const token = localStorage.getItem("access_token");
  const response = await fetch(`${API}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
    },
  });

  const responseText = await response.text();
  let data: unknown = {};
  if (responseText) {
    try {
      data = JSON.parse(responseText) as unknown;
    } catch {
      throw new Error(`The API returned an invalid response (HTTP ${response.status}).`);
    }
  }

  if (!response.ok) {
    const detail = isRecord(data) ? data.detail : undefined;
    const message =
      typeof detail === "string"
      ? detail
      : Array.isArray(detail)
        ? detail
            .map((issue) => {
              if (isRecord(issue) && "msg" in issue) {
                return String(issue.msg);
              }
              return "";
            })
            .filter(Boolean)
            .join(" ")
        : isRecord(data) && typeof data.error === "string"
          ? data.error
          : `Request failed (HTTP ${response.status}).`;
    throw new Error(message);
  }
  return data as T;
}