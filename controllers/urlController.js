import urlModel from "../models/urlModel.js";
import { generateId } from "../utils/generateId.js";

export const createShortUrl = async (req, res) => {
  const { originalUrl, customShortId } = req.body;
  let existing = await urlModel.findOne({ originalUrl });
  if (existing) {
    return res.json({
      shortUrl: `${process.env.BASE_URL}/${existing.shortId}`,
      originalUrl,
      clicks: existing.clicks,
    });
  }

  let shortId = customShortId || generateId();

  if (customShortId) {
    const taken = await urlModel.findOne({ shortId: customShortId });
    if (taken) {
      return res
        .status(400)
        .json({ error: "Custom short URL is already taken." });
    }
  }

  const newUrl = await urlModel.create({ shortId, originalUrl });

  res.json({
    shortUrl: `${process.env.BASE_URL}/${shortId}`,
    originalUrl,
    clicks: newUrl.clicks,
  });
};

export const redirectUrl = async (req, res) => {
  const { shortId } = req.params;
  const url = await urlModel.findOne({ shortId });
  if (!url) {
    return res.status(404).json({ error: "URL not found" });
  }
  url.clicks++;
  await url.save();
  res.json({
    shortUrl: `${process.env.BASE_URL}/${url.shortId}`,
    originalUrl: url.originalUrl,
    clicks: url.clicks,
  });
};

// Update a short URL
export const updateShortUrl = async (req, res) => {
  const { shortId } = req.params;
  const { originalUrl } = req.body;
  const url = await urlModel.findOneAndUpdate(
    { shortId },
    { originalUrl },
    { new: true }
  );
  if (!url) {
    return res.status(404).json({ error: "URL not found" });
  }
  res.json({
    shortUrl: `${process.env.BASE_URL}/${url.shortId}`,
    originalUrl: url.originalUrl,
    clicks: url.clicks,
  });
};

// Delete a short URL
export const deleteShortUrl = async (req, res) => {
  const { shortId } = req.params;
  const url = await urlModel.findOneAndDelete({ shortId });
  if (!url) {
    return res.status(404).json({ error: "URL not found" });
  }
  res.json({ message: "Short URL deleted successfully." });
};
