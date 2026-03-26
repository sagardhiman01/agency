const apiBase = import.meta.env.VITE_API_URL;

export function apiUrl(pathname) {
  if (apiBase) {
    return `${apiBase.replace(/\/$/, "")}${pathname}`;
  }

  return `/api${pathname}`;
}

export async function fetchJson(pathname, options = {}) {
  const response = await fetch(apiUrl(pathname), {
    credentials: "include",
    ...options
  });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || "Request failed.");
  }

  return payload;
}
