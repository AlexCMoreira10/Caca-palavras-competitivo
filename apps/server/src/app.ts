import express, { type Express } from "express";
import { SERVICE_NAME, type HealthCheckResponse } from "@party-games/shared";

export function createApp(): Express {
  const app = express();

  app.get("/api/health", (_request, response) => {
    const body: HealthCheckResponse = {
      status: "ok",
      service: SERVICE_NAME,
    };

    response.status(200).json(body);
  });

  return app;
}
