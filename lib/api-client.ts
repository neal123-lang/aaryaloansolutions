export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type ApiOptions = Omit<RequestInit, "body"> & {
  json?: unknown; // object to send as JSON
  body?: BodyInit | null; // use for FormData (CSV upload)
};

export async function api<T = any>(
  url: string,
  { json, body, headers, ...rest }: ApiOptions = {},
): Promise<T> {
  const response = await fetch(url, {
    ...rest,
    headers: {
      ...(json !== undefined ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: json !== undefined ? JSON.stringify(json) : body,
    credentials: "same-origin",
  });

  const data = await response.json().catch(() => ({}));

  // Session expired or account disabled -> back to login.
  if (
    response.status === 401 &&
    typeof window !== "undefined" &&
    !url.startsWith("/api/auth/login")
  ) {
    window.location.assign(
      `/admin/login?next=${encodeURIComponent(window.location.pathname)}`,
    );
  }

  if (!response.ok) {
    throw new ApiError(
      data.message || data.error || "Request failed.",
      response.status,
    );
  }

  return data as T;
}
