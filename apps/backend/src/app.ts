import express from "express"; // Import the Express framework to create the server and handle routing
import cors from "cors"; // Import the CORS middleware to handle Cross-Origin Resource Sharing
import helmet from "helmet";
import cookieParser from "cookie-parser"; // Import the cookie-parser middleware to parse cookies
import rateLimit from "express-rate-limit";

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

app.get("/api/v1/health", (_req, res) => {
  return res.status(200).json({
    success: true,
    data: {
      status: "healthy",
      service: "Urmall.ng Backend...",
    },
  });
});

export default app;
