import { Router, type IRouter } from "express";
import { localizeComparison, localizeOverview, parseLang } from "../lib/i18n.js";
import { logger } from "../lib/logger.js";
import { getMarketComparison } from "../services/market/comparison.js";
import { getMarketOverview } from "../services/market/overview.js";

const router: IRouter = Router();

router.get("/market/overview", async (req, res) => {
  try {
    const lang = parseLang(req.query.lang);
    res.json(localizeOverview(await getMarketOverview(), lang));
  } catch (error) {
    logger.error({ err: error }, "MarketLens market overview failed");
    res.status(502).json({ error: "Live market data is unavailable right now. Please try again shortly." });
  }
});

router.get("/market/comparison", async (req, res) => {
  try {
    const lang = parseLang(req.query.lang);
    res.json(localizeComparison(await getMarketComparison(), lang));
  } catch (error) {
    logger.error({ err: error }, "MarketLens market comparison failed");
    res.status(502).json({ error: "The comparison data is unavailable right now. Please try again shortly." });
  }
});

export default router;
