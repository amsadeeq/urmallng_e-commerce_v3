import mongoose from "mongoose";

import { env } from "./env.js";

export const connectDatabase = async (): Promise<void> => {
  await mongoose
    .connect(env.MONGODB_CONNECT_STRING, {
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      console.log("MongoDB connected successfully.");
    })
    .catch((error) => {
      console.error("Error connecting to MongoDB:", error);
      process.exit(1);
    });
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.connection.close();

  console.log("MongoDB connection closed.");
};
