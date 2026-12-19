// Shapes shared across the API. They mirror the schemas in lib/api-spec/openapi.yaml.

export type Direction =
  | "strong-up"
  | "up"
  | "neutral"
  | "down"
  | "strong-down";

export type NewsImpact = {
  asset: string;
  direction: Direction;
  score: number;
  confidence: number;
  rationale: string;
  whatWouldChangeView: string;
};

export type NewsArticle = {
  id: string;
  headline: string;
  source: string;
  url: string;
  publishedAt: string;
  imageUrl: string | null;
  affectedAssets: string[];
  explanation: string;
  whatWouldChangeView: string;
  impacts: NewsImpact[];
};

export type MarketAsset = {
  id: string;
  name: string;
  symbol: string;
  value: number;
  formattedValue: string;
  change: number;
  changePercent: number;
  lastUpdated: string;
  /** Market date the price belongs to (YYYY-MM-DD, New York). */
  tradingDay: string;
  source: string;
  status: "up" | "down" | "neutral";
};

export type NewsSnapshotValue = {
  articles: NewsArticle[];
  updatedAt: string;
  query: string;
};

export type XPost = {
  id: string;
  text: string;
  url: string;
  authorName: string;
  authorUsername: string;
  createdAt: string;
  affectedAssets: string[];
  impacts: NewsImpact[];
  explanation: string | null;
  whatWouldChangeView: string | null;
};

export type XFeed = {
  enabled: boolean;
  updatedAt: string | null;
  accounts: string[];
  posts: XPost[];
};
