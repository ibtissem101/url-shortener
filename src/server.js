import express from "express";
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import urlRoutes from "../routes/urlRoutes.js";
import { errorHandler } from "../middlewares/errorHandler.js";
import { apiLimiter } from "../middlewares/rateLimit.js";
import { validateBody, urlSchema } from "../middlewares/validateBody.js";
import winston from "winston";
dotenv.config();

connectDB();

const app = express();

// Winston logger setup
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "app.log" }),
  ],
});

app.use(express.json());
app.use(apiLimiter);

// Log all requests
app.use((req, res, next) => {
  logger.info({ method: req.method, url: req.url, body: req.body });
  next();
});

// Root route
app.get("/", (req, res) => {
  res.send("URL Shortener API is running");
});

// Use Joi validation for POST /shorten
app.use("/shorten", validateBody(urlSchema));

// Routes
app.use("/", urlRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  console.log(` Server running on port ${PORT}`);
});
