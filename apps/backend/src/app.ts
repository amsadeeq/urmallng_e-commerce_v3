import express from "express"; // Import the Express framework to create the server and handle routing
import cors from "cors"; // Import the CORS middleware to handle Cross-Origin Resource Sharing
import helmet from "helmet";
import cookieParser from "cookie-parser"; // Import the cookie-parser middleware to parse cookies
import rateLimit from "express-rate-limit";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { env } from "./config/env.js";
import { AppError } from "./shared/errors/app-error.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(express.json({ limit: "2mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "2mb",
  }),
);

app.use(cookieParser());

const globalRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 1000,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use(globalRateLimiter);

// routes first
app.get(`${env.API}/health`, (_req, res) => {
  return res.status(200).json({
    success: true,
    data: {
      status: "healthy",
      service: "Urmall.ng Backend...",
    },
  });
});

// Temporary Test Error Middleware
app.get(`${env.API}/test-error`, () => {
  throw new AppError("BAD_REQUEST", "This is a test error", 400);
});

// 404 must come after all routes
app.use(notFoundMiddleware);

// error handler must be last
app.use(errorMiddleware);

export default app;
