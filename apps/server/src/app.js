import cors from "cors";
import express from "express";
import helmet from "helmet";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({
    origin: process.env.WEB_ORIGIN ?? "http://localhost:5173",
    credentials: true
  }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/health", (_request, response) => {
    response.status(200).json({
      status: "ok",
      service: "ai-business-assistant-api",
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/v1", (_request, response) => {
    response.json({ name: "AI Business Assistant API", version: "v1" });
  });

  app.use((error, _request, response, _next) => {
    console.error("Unhandled request error", error);
    response.status(500).json({
      error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." }
    });
  });

  return app;
}
