import { Router, type IRouter } from "express";
import { z } from "zod";
import { localizeNews, localizeXFeed, parseLang } from "../lib/i18n.js";
import { logger } from "../lib/logger.js";
import { getNews } from "../services/news/daily-news.js";
import { getXFeed } from "../services/news/x-posts.js";

const GetNewsQueryParams = z.object({
  limit: z.coerce.number().int().min(1).max(20).default(10),
});

const router: IRouter = Router();

router.get("/news", async (req, res) => {
  try {
    const parsed = GetNewsQueryParams.safeParse({
      limit: req.query.limit ? Number(req.query.limit) : undefined,
    });
    if (!parsed.success) {
      res.status(400).json({ error: "Limit must be a number between 1 and 20." });
      return;
    }
    const lang = parseLang(req.query.lang);
    res.json(localizeNews(await getNews(parsed.data.limit), lang));
  } catch (error) {
    logger.error({ err: error }, "MarketLens news failed");
    res.status(502).json({ error: "Current news is unavailable right now. Please try again shortly." });
  }
});

router.get("/news/x", async (req, res) => {
  try {
    const lang = parseLang(req.query.lang);
    res.json(localizeXFeed(await getXFeed(), lang));
  } catch (error) {
    logger.error({ err: error }, "MarketLens X feed failed");
    res.status(502).json({ error: "Posts from X are unavailable right now. Please try again shortly." });
  }
});

export default router;
