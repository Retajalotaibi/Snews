import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { MongoClient } from "mongodb";
import type { NewsSnapshotValue } from "../../types.js";
import { logger } from "../../lib/logger.js";

type NewsSnapshotDocument = NewsSnapshotValue & {
  dateKey: string;
  savedAt: Date;
};

const DEFAULT_MONGODB_URI = "mongodb://127.0.0.1:27017/marketlens";

let clientPromise: Promise<MongoClient> | null = null;
let indexesPromise: Promise<void> | null = null;

export async function getCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    if (process.env.VERCEL || process.env.NODE_ENV === "production") {
      throw new Error("MONGODB_URI is not configured in environment");
    }
  }
  const targetUri = uri || DEFAULT_MONGODB_URI;

  if (!clientPromise) {
    const client = new MongoClient(targetUri, {
      serverSelectionTimeoutMS: 5_000,
      connectTimeoutMS: 5_000,
      appName: "MarketLens",
    });
    clientPromise = client.connect().catch((err) => {
      clientPromise = null;
      throw err;
    });
  }

  const client = await clientPromise;
  const dbName = process.env.MONGODB_DB_NAME || "marketlens";
  const collection = client
    .db(dbName)
    .collection<NewsSnapshotDocument>("news_snapshots");

  if (!indexesPromise) {
    indexesPromise = Promise.all([
      collection.createIndex({ dateKey: 1 }, { unique: true }),
      collection.createIndex(
        { savedAt: 1 },
        { expireAfterSeconds: 45 * 24 * 60 * 60 },
      ),
    ])
      .then(() => undefined)
      .catch((err) => {
        logger.warn({ err: err?.message || err }, "Failed to create MongoDB indexes on news_snapshots");
      });
  }
  await indexesPromise;

  return collection;
}

export async function checkDbConnection(): Promise<{ ok: boolean; message: string; uri: string }> {
  const uri = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;
  try {
    const collection = await getCollection();
    const count = await collection.countDocuments();
    return { ok: true, message: `MongoDB connected (${count} snapshots stored)`, uri: maskUri(uri) };
  } catch (err: any) {
    clientPromise = null;
    return { ok: false, message: `MongoDB connection error: ${err?.message || err}`, uri: maskUri(uri) };
  }
}

function maskUri(uri: string): string {
  return uri.replace(/\/\/[^:]+:[^@]+@/, "//***:***@");
}

// Local fallback: while MongoDB is unreachable, each day's snapshot is also kept
// as a JSON file (git-ignored .cache/news locally; /tmp on Vercel, which is the
// only writable folder there and lasts only as long as the instance).
const LOCAL_DIR =
  process.env.NEWS_CACHE_DIR ||
  (process.env.VERCEL ? path.join(os.tmpdir(), "marketlens-news") : path.resolve(".cache", "news"));

function localFile(dateKey: string) {
  return path.join(LOCAL_DIR, `${dateKey}.json`);
}

async function readLocalSnapshot(dateKey: string): Promise<NewsSnapshotValue | null> {
  try {
    const value = JSON.parse(await readFile(localFile(dateKey), "utf8")) as NewsSnapshotValue;
    logger.info({ dateKey, file: localFile(dateKey) }, "Loaded news snapshot from local file");
    return value;
  } catch {
    return null; // no file for today yet
  }
}

async function writeLocalSnapshot(dateKey: string, value: NewsSnapshotValue) {
  try {
    await mkdir(LOCAL_DIR, { recursive: true });
    await writeFile(localFile(dateKey), JSON.stringify(value, null, 2));
    logger.info({ dateKey, file: localFile(dateKey) }, "Saved news snapshot to local file");
  } catch (err: any) {
    logger.warn({ err: err?.message || err }, "Could not write local news snapshot");
  }
}

/** Today's snapshot from MongoDB, or from the local file when MongoDB is unavailable. */
export async function readNewsSnapshot(dateKey: string): Promise<NewsSnapshotValue | null> {
  return (await readMongoSnapshot(dateKey)) ?? (await readLocalSnapshot(dateKey));
}

/** Saves to MongoDB, and always to the local file as a backup. */
export async function writeNewsSnapshot(dateKey: string, value: NewsSnapshotValue): Promise<void> {
  await Promise.all([writeMongoSnapshot(dateKey, value), writeLocalSnapshot(dateKey, value)]);
}

async function readMongoSnapshot(dateKey: string): Promise<NewsSnapshotValue | null> {
  try {
    const collection = await getCollection();
    const document = await collection.findOne({ dateKey });
    if (!document) return null;

    return {
      articles: document.articles,
      updatedAt: document.updatedAt,
      query: document.query,
    } satisfies NewsSnapshotValue;
  } catch (err: any) {
    logger.warn({ err: err?.message || err }, "Could not read news snapshot from MongoDB");
    clientPromise = null;
    return null;
  }
}

async function writeMongoSnapshot(dateKey: string, value: NewsSnapshotValue): Promise<void> {
  try {
    const collection = await getCollection();
    await collection.replaceOne(
      { dateKey },
      {
        ...value,
        dateKey,
        savedAt: new Date(),
      },
      { upsert: true },
    );
    logger.info({ dateKey, count: value.articles.length }, "Saved news snapshot to MongoDB");
  } catch (err: any) {
    logger.warn({ err: err?.message || err }, "Could not write news snapshot to MongoDB");
    clientPromise = null;
  }
}