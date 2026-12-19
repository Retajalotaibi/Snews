import { fetchJson, requireApiKey } from "../../lib/http.js";
import type { NewsArticle, NewsSnapshotValue } from "../../types.js";
import { analyzeArticle } from "./analyze.js";

type NewsApiArticle = {
  title?: string;
  description?: string | null;
  content?: string | null;
  url?: string;
  publishedAt?: string;
  urlToImage?: string | null;
  source?: { name?: string };
};

// Market and geopolitical catalysts, matched against headlines. Broad words such as
// "shipping", "USD" or "Treasury" pulled in shopping deals and crypto press releases.
export const NEWS_QUERY =
  '(oil OR crude OR Brent OR OPEC OR "energy prices" OR "Strait of Hormuz" OR Hormuz OR tanker OR sanctions OR Iran OR ceasefire OR tariffs OR "trade war" OR inflation OR CPI OR "Federal Reserve" OR Fed OR "interest rates" OR "rate hike" OR "rate cut" OR "bond yields" OR "Treasury yields" OR "S&P 500" OR Nasdaq OR "Wall Street" OR stocks OR recession OR GDP OR "jobs report" OR payrolls OR gold)';

// Only established news outlets, so the desk never shows deal sites or press releases.
const NEWS_DOMAINS = [
  "reuters.com", "cnbc.com", "apnews.com", "aljazeera.com", "bbc.com", "bbc.co.uk",
  "ft.com", "bloomberg.com", "wsj.com", "marketwatch.com", "finance.yahoo.com",
  "investing.com", "oilprice.com", "businessinsider.com", "theguardian.com",
  "fortune.com", "axios.com", "foxbusiness.com", "economist.com", "arabnews.com",
  "thenationalnews.com", "cnn.com", "nytimes.com", "washingtonpost.com", "npr.org",
  "forbes.com", "barrons.com", "fxstreet.com", "kitco.com",
].join(",");

// Ask for many candidates; most are filtered out by the analysis rules.
const NEWS_CANDIDATES = 100;
const NEWS_SNAPSHOT_LIMIT = 20;

export async function fetchFreshNews(): Promise<NewsSnapshotValue> {
  const apiKey = requireApiKey("NEWS_API_KEY");
  const params = new URLSearchParams({
    q: NEWS_QUERY,
    language: "en",
    sortBy: "publishedAt",
    searchIn: "title",
    domains: NEWS_DOMAINS,
    pageSize: String(NEWS_CANDIDATES),
    apiKey,
  });
  const payload = await fetchJson<{
    status?: string;
    code?: string;
    message?: string;
    articles?: NewsApiArticle[];
  }>(`https://newsapi.org/v2/everything?${params.toString()}`, "NewsAPI");

  if (payload.status !== "ok" || !Array.isArray(payload.articles)) {
    throw new Error(payload.message ?? "NewsAPI returned no articles");
  }

  const articles = payload.articles
    .filter((article) => article.title && article.url && article.publishedAt)
    .map((article, index) => {
      const headline = article.title!.replace(/\s+-\s+[^-]+$/, "").trim();
      const analysis = analyzeArticle(headline);
      if (!analysis) return null;
      return {
        id: `${article.publishedAt}-${index}`,
        headline,
        source: article.source?.name ?? "NewsAPI",
        url: article.url!,
        publishedAt: article.publishedAt!,
        imageUrl: article.urlToImage ?? null,
        ...analysis,
      };
    })
    .filter((article): article is NewsArticle => article !== null)
    .slice(0, NEWS_SNAPSHOT_LIMIT);

  return {
    articles,
    updatedAt: new Date().toISOString(),
    query: NEWS_QUERY,
  };
}
