import type { NewsSnapshotValue } from "../../types.js";
import { fetchFreshNews } from "./newsapi.js";
import { readNewsSnapshot, writeNewsSnapshot } from "./snapshot-store.js";

// One news snapshot per day (Kuwait time), shared by concurrent requests.
let dailyNews:
  | { dateKey: string; value: NewsSnapshotValue }
  | null = null;
let dailyNewsPromise:
  | { dateKey: string; promise: Promise<NewsSnapshotValue> }
  | null = null;


function getKuwaitDateKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuwait",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function sliceNews(value: NewsSnapshotValue, limit: number) {
  return {
    ...value,
    articles: value.articles.slice(0, limit),
  };
}

// Older builds saved invented placeholder stories (ids "seed-1"…) as the day's
// snapshot. Never serve those again.
function isPlaceholderSnapshot(value: NewsSnapshotValue) {
  return value.articles.some((article) => article.id.startsWith("seed-"));
}

/** Today's stored snapshot if there is a real one, otherwise a fresh NewsAPI fetch. Throws if neither works. */
async function loadDailyNews(dateKey: string): Promise<NewsSnapshotValue> {
  const stored = await readNewsSnapshot(dateKey);
  if (stored && stored.articles.length > 0 && !isPlaceholderSnapshot(stored)) {
    return stored;
  }

  const fresh = await fetchFreshNews();
  await writeNewsSnapshot(dateKey, fresh);
  return fresh;
}

export async function getNews(limit = 8) {
  const dateKey = getKuwaitDateKey();
  if (dailyNews?.dateKey === dateKey) {
    return sliceNews(dailyNews.value, limit);
  }

  if (!dailyNewsPromise || dailyNewsPromise.dateKey !== dateKey) {
    dailyNewsPromise = {
      dateKey,
      promise: loadDailyNews(dateKey),
    };
  }

  const currentPromise = dailyNewsPromise;
  try {
    const value = await currentPromise.promise;
    dailyNews = { dateKey, value };
    return sliceNews(value, limit);
  } finally {
    if (dailyNewsPromise === currentPromise) {
      dailyNewsPromise = null;
    }
  }
}
