import dotenv from "dotenv";
dotenv.config();
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(3000),

  MONGODB_CONNECT_STRING: z.string().min(1, "MONGODB_URI is required"),
  API: z.string().min(1, "API path is required"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment variables:");
  console.error(parsedEnv.error.flatten());

  process.exit(1);
}

export const env = parsedEnv.data;
