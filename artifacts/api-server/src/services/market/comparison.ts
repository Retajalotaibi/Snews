import { getNews } from "../news/daily-news.js";
import { getMarketOverview } from "./overview.js";

export async function getMarketComparison() {
  const [overview, news] = await Promise.all([getMarketOverview(), getNews(8)]);
  const inflationRisk = news.articles.some((article) =>
    /\b(inflation|cpi|consumer prices|oil supply|hormuz)\b/.test(article.headline.toLowerCase()),
  );
  const ratesRisk = news.articles.some((article) =>
    /\b(rate hikes?|higher interest rates|higher-for-longer|hawkish)\b/.test(article.headline.toLowerCase()),
  );
  const geopoliticalRisk = overview.geopoliticalRiskScore >= 50;

  const goldScore = Math.min(
    100,
    45 + (geopoliticalRisk ? 22 : 0) + (inflationRisk ? 18 : 0) - (ratesRisk ? 10 : 0),
  );
  const stocksScore = Math.min(
    100,
    55 - (geopoliticalRisk ? 18 : 0) - (inflationRisk ? 12 : 0) - (ratesRisk ? 12 : 0),
  );
  const favored = goldScore - stocksScore > 8 ? "gold" : stocksScore - goldScore > 8 ? "stocks" : "balanced";

  return {
    updatedAt: new Date().toISOString(),
    goldScore,
    stocksScore,
    favored,
    riskLevel: overview.geopoliticalRisk,
    supportiveFactors: [
      ...(geopoliticalRisk ? ["Elevated geopolitical risk can increase demand for defensive assets."] : []),
      ...(inflationRisk ? ["Inflation and energy headlines can support gold as a store-of-value narrative."] : []),
      ...(overview.assets.find((asset) => asset.id === "sp500" && asset.status === "up")
        ? ["Recent equity momentum remains a positive signal for stocks."]
        : []),
    ],
    negativeFactors: [
      ...(ratesRisk ? ["Higher-rate language can pressure gold and long-duration growth stocks."] : []),
      ...(geopoliticalRisk ? ["Geopolitical uncertainty can weigh on earnings expectations and risk appetite."] : []),
      ...(inflationRisk ? ["Sticky inflation can keep policy restrictive for longer."] : []),
    ],
    explanation:
      favored === "gold"
        ? "The current mix is more supportive of gold than broad US stocks, mainly because defensive and inflation-sensitive signals are outweighing growth support."
        : favored === "stocks"
          ? "The current mix is more supportive of broad US stocks, though the comparison can change quickly as rates and geopolitical headlines move."
          : "The signals are mixed. Neither asset has a decisive edge from this snapshot, so treat the comparison as a framework for learning rather than a call to action.",
  };
}
