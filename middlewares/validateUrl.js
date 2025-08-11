import validUrl from "valid-url";

export const validateUrl = (req, res, next) => {
  const { originalUrl } = req.body;
  if (!validUrl.isUri(originalUrl)) {
    return res.status(400).json({ error: "Invalid URL" });
  }
  next();
};
