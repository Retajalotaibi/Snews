import { logger } from "../../lib/logger.js";
import type { MarketAsset } from "../../types.js";
import { getQuote, parseQuote } from "../market-data/alpha-vantage.js";
import { getNews } from "../news/daily-news.js";

export async function getMarketOverview() {
  const proxies = [
    { symbol: "GLD", id: "gold", name: "Gold" },
    { symbol: "SPY", id: "sp500", name: "S&P 500" },
    { symbol: "USO", id: "oil", name: "Oil" },
  ];
  const [quotes, news] = await Promise.all([
    Promise.allSettled(proxies.map((proxy) => getQuote(proxy.symbol))),
    getNews(5),
  ]);

  // Show the instruments that did report; the page flags a partial board.
  const assets: MarketAsset[] = [];
  quotes.forEach((result, index) => {
    const { symbol, id, name } = proxies[index];
    if (result.status === "fulfilled") {
      assets.push(parseQuote(result.value, id, name, symbol, `Alpha Vantage · ${symbol} proxy`));
    } else {
      logger.warn({ err: result.reason, symbol }, "Quote unavailable; leaving it off the board");
    }
  });
  if (assets.length === 0) {
    throw new Error("No market quotes are available");
  }

  const riskSignals = news.articles.reduce((score, article) => {
    const title = article.headline.toLowerCase();
    if (/\b(war|conflicts?|sanctions?|tanker attack|shipping disruption)\b/.test(title)) {
      return score + 14;
    }
    if (/\b(iran|hormuz|oil supply|inflation)\b/.test(title)) {
      return score + 8;
    }
    return score;
  }, 18);
  const score = Math.min(100, riskSignals);
  const risk =
    score >= 75 ? "high" : score >= 50 ? "elevated" : score >= 30 ? "moderate" : "low";

  return {
    updatedAt: new Date().toISOString(),
    assets,
    geopoliticalRisk: risk,
    geopoliticalRiskScore: score,
    geopoliticalRiskLabel:
      risk === "high"
        ? "High"
        : risk === "elevated"
          ? "Elevated"
          : risk === "moderate"
            ? "Moderate"
            : "Low",
    riskDrivers: news.articles
      .slice(0, 3)
      .map((article) => article.headline),
  };
}
