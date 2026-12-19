// Recent posts from a fixed list of official accounts on X, run through the
// same rules as news headlines. Needs X_BEARER_TOKEN; without it the feed is
// reported as disabled and the page hides it.
//
// X bills per post read, so the feed is cached and only asks X for posts newer
// than the newest one it already has (since_id).

import { logger } from "../../lib/logger.js";
import type { XFeed, XPost } from "../../types.js";
import { analyzeArticle } from "./analyze.js";

// Override with X_ACCOUNTS=handle1,handle2 (no @).
const DEFAULT_ACCOUNTS = [
  "federalreserve",
  "ecb",
  "OPECSecretariat",
  "USTreasury",
  "BLS_gov",
  "EIAgov",
  "IMFNews",
];

// Overridable only so tests can point at a local stand-in for X.
const X_API_BASE_URL = process.env.X_API_BASE_URL ?? "https://api.x.com";
const REFRESH_MS = 15 * 60 * 1_000;
const MAX_RESULTS = 100; // per request; X allows 10–100. Most posts are filtered out.
const KEEP_POSTS = 30;
const KEEP_FETCHED = 300; // remembered so since_id never re-reads (and re-bills) them

type XApiResponse = {
  data?: { id: string; text: string; author_id?: string; created_at?: string }[];
  includes?: { users?: { id: string; name: string; username: string }[] };
  meta?: { newest_id?: string; result_count?: number };
  title?: string;
  detail?: string;
  errors?: { message?: string; detail?: string }[];
};

let cache: { posts: XPost[]; newestId: string | null; updatedAt: string; fetchedAt: number } | null = null;
let inFlight: Promise<void> | null = null;
let lastFailure: { at: number; error: unknown } | null = null;
const RETRY_AFTER_FAILURE_MS = 60 * 1_000;

function accounts(): string[] {
  const configured = process.env.X_ACCOUNTS?.split(",").map((a) => a.trim().replace(/^@/, "")).filter(Boolean);
  return configured?.length ? configured : DEFAULT_ACCOUNTS;
}

function toPost(
  tweet: NonNullable<XApiResponse["data"]>[number],
  users: Map<string, { name: string; username: string }>,
): XPost {
  const author = (tweet.author_id && users.get(tweet.author_id)) || { name: "X", username: "i" };
  // Rules are written for headlines: drop links, hashtags and @mentions before
  // matching (a "#OPEC" tag on a holiday greeting is not an OPEC decision).
  const cleaned = tweet.text
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[#@]\w+/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  // Blogs, research and podcasts discuss topics; they are not market events.
  // A post that opens with a question ("What drove inflation…?") is a discussion, not news.
  const opensWithQuestion = /^[^.!]*\?/.test(cleaned);
  const commentary = opensWithQuestion || /\b(blog|podcast|episode|magazine|f&d|weekend read|webinar|research|paper|study|working paper|interview|transcript|calendar|explainer)\b/i.test(cleaned);
  const analysis = commentary ? null : analyzeArticle(cleaned);
  return {
    id: tweet.id,
    text: tweet.text,
    url: `https://x.com/${author.username}/status/${tweet.id}`,
    authorName: author.name,
    authorUsername: author.username,
    createdAt: tweet.created_at ?? new Date().toISOString(),
    affectedAssets: analysis?.affectedAssets ?? [],
    impacts: analysis?.impacts ?? [],
    explanation: analysis?.explanation ?? null,
    whatWouldChangeView: analysis?.whatWouldChangeView ?? null,
  };
}

async function refresh(token: string): Promise<void> {
  const query = `(${accounts().map((a) => `from:${a}`).join(" OR ")}) -is:retweet -is:reply`;
  const params = new URLSearchParams({
    query,
    max_results: String(MAX_RESULTS),
    "tweet.fields": "created_at,author_id",
    expansions: "author_id",
    "user.fields": "name,username",
  });
  if (cache?.newestId) params.set("since_id", cache.newestId);

  const response = await fetch(`${X_API_BASE_URL}/2/tweets/search/recent?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = (await response.json().catch(() => ({}))) as XApiResponse;
  if (!response.ok) {
    const reason = payload.detail || payload.title || payload.errors?.[0]?.message || "unknown error";
    throw new Error(`X returned HTTP ${response.status}: ${reason}`);
  }

  const users = new Map((payload.includes?.users ?? []).map((u) => [u.id, u]));
  const fresh = (payload.data ?? []).map((tweet) => toPost(tweet, users));
  const known = new Set(fresh.map((post) => post.id));
  const posts = [...fresh, ...(cache?.posts ?? []).filter((post) => !known.has(post.id))]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, KEEP_FETCHED);

  cache = {
    posts,
    newestId: payload.meta?.newest_id ?? cache?.newestId ?? null,
    updatedAt: new Date().toISOString(),
    fetchedAt: Date.now(),
  };
  logger.info({ newPosts: fresh.length }, "Refreshed X feed");
}

export async function getXFeed(): Promise<XFeed> {
  const token = process.env.X_BEARER_TOKEN;
  if (!token) {
    return { enabled: false, updatedAt: null, accounts: accounts(), posts: [] };
  }

  const recentlyFailed = lastFailure && Date.now() - lastFailure.at < RETRY_AFTER_FAILURE_MS;
  if (recentlyFailed && !cache) throw lastFailure!.error;

  if (!recentlyFailed && (!cache || Date.now() - cache.fetchedAt > REFRESH_MS)) {
    inFlight ??= refresh(token).finally(() => {
      inFlight = null;
    });
    try {
      await inFlight;
    } catch (err) {
      lastFailure = { at: Date.now(), error: err };
      // Keep showing the last real posts (with their real refresh time) if we have them.
      if (!cache) throw err;
      logger.warn({ err }, "X refresh failed; serving the last real posts");
    }
  }

  // Only posts with a clear market link are shown.
  const relevant = cache!.posts.filter((post) => post.impacts.length > 0).slice(0, KEEP_POSTS);
  return { enabled: true, updatedAt: cache!.updatedAt, accounts: accounts(), posts: relevant };
}
