export function requireApiKey(name: "NEWS_API_KEY" | "ALPHA_VANTAGE_API_KEY") {
  const key = process.env[name];
  if (!key) {
    throw new Error(`${name} is not configured`);
  }
  return key;
}

export async function fetchJson<T>(url: string, service: string): Promise<T> {
  const response: any = await fetch(url);
  if (!response.ok) {
    throw new Error(`${service} returned HTTP ${response.status}`);
  }
  return response.json() as Promise<T>;
}
