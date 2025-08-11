import express from "express";
import {
  createShortUrl,
  redirectUrl,
  updateShortUrl,
  deleteShortUrl,
} from "../controllers/urlController.js";
import { validateUrl } from "../middlewares/validateUrl.js";

const router = express.Router();

// CRUD routes
router.post("/shorten", validateUrl, createShortUrl);
router.get("/:shortId", redirectUrl);
router.put("/:shortId", validateUrl, updateShortUrl);
router.delete("/:shortId", deleteShortUrl);

export default router;
