// Alpha Vantage quotes. The free tier allows about 1 request per second and only
// 25 requests a day, so calls are queued, spaced out and cached for hours. Quotes
// are end-of-day outside US market hours, so a long cache loses nothing. GLD, SPY and USO stand in for gold, the S&P 500 and oil.

import { fetchJson, requireApiKey } from "../../lib/http.js";
import { logger } from "../../lib/logger.js";
import type { MarketAsset } from "../../types.js";

export type AlphaVantageQuote = {
  "01. symbol"?: string;
  "05. price"?: string;
  "09. change"?: string;
  "07. latest trading day"?: string;
  "10. change percent"?: string;
};

const ALPHA_REQUEST_GAP_MS = 1_500;
const BURST_RETRY_DELAY_MS = 2_000;
const QUOTE_CACHE_TTL_MS = 3 * 60 * 60 * 1_000; // 3 quotes × 8 refreshes ≈ 24 requests a day


let lastAlphaRequestAt = 0;
let alphaRequestQueue = Promise.resolve();
export type FetchedQuote = { quote: AlphaVantageQuote; fetchedAt: string };

const quoteCache = new Map<string, FetchedQuote & { expiresAt: number }>();

async function fetchAlphaVantage<T>(url: string): Promise<T> {
  const request = alphaRequestQueue.then(async () => {
    const waitMs = Math.max(
      0,
      ALPHA_REQUEST_GAP_MS - (Date.now() - lastAlphaRequestAt),
    );
    if (waitMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
    lastAlphaRequestAt = Date.now();
    return fetchJson<T>(url, "Alpha Vantage");
  });
  alphaRequestQueue = request.then(
    () => undefined,
    () => undefined,
  );
  return request;
}

// All three proxies are ETFs priced in US dollars (SPY is not the S&P 500 index level).
function formatValue(value: number) {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function parseQuote(
  { quote, fetchedAt }: FetchedQuote,
  id: string,
  name: string,
  symbol: string,
  source: string,
): MarketAsset {
  const value = Number(quote["05. price"]);
  const change = Number(quote["09. change"]);
  const changePercent = Number.parseFloat(
    quote["10. change percent"]?.replace("%", "") ?? "NaN",
  );

  if (
    !Number.isFinite(value) ||
    !Number.isFinite(change) ||
    !Number.isFinite(changePercent)
  ) {
    throw new Error(`Alpha Vantage returned an incomplete quote for ${symbol}`);
  }

  return {
    id,
    name,
    symbol,
    value,
    formattedValue: formatValue(value),
    change,
    changePercent,
    lastUpdated: fetchedAt,
    tradingDay: quote["07. latest trading day"] ?? fetchedAt.slice(0, 10),
    source,
    status: changePercent > 0.05 ? "up" : changePercent < -0.05 ? "down" : "neutral",
  };
}

/**
 * Returns a real quote or throws. When Alpha Vantage is rate-limited, the last
 * real quote is reused (with its original fetch time) rather than inventing one.
 */
export async function getQuote(symbol: string): Promise<FetchedQuote> {
  const cached = quoteCache.get(symbol);
  if (cached && cached.expiresAt > Date.now()) {
    return cached;
  }

  const apiKey = requireApiKey("ALPHA_VANTAGE_API_KEY");
  const params = new URLSearchParams({
    function: "GLOBAL_QUOTE",
    symbol,
    apikey: apiKey,
  });

  type Payload = { "Global Quote"?: AlphaVantageQuote; Note?: string; Information?: string };
  const url = `https://www.alphavantage.co/query?${params.toString()}`;

  try {
    let payload = await fetchAlphaVantage<Payload>(url);
    const notice = payload.Note || payload.Information || "";
    if (!payload["Global Quote"]?.["05. price"] && /per second/i.test(notice)) {
      // "1 request per second": wait and try once more instead of dropping the card.
      await new Promise((resolve) => setTimeout(resolve, BURST_RETRY_DELAY_MS));
      payload = await fetchAlphaVantage<Payload>(url);
    }

    const quote = payload["Global Quote"];
    if (quote && quote["05. price"]) {
      const fresh = { quote, fetchedAt: new Date().toISOString() };
      quoteCache.set(symbol, { ...fresh, expiresAt: Date.now() + QUOTE_CACHE_TTL_MS });
      return fresh;
    }
    throw new Error(
      `Alpha Vantage returned no quote for ${symbol}: ${payload.Note || payload.Information || "empty response"}`,
    );
  } catch (err) {
    if (cached) {
      logger.warn({ err, symbol }, "Alpha Vantage unavailable; reusing last real quote");
      return cached;
    }
    throw err;
  }
}
