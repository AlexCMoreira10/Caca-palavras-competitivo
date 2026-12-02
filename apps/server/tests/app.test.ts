import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";
import { SERVICE_NAME, type HealthCheckResponse } from "@party-games/shared";

describe("GET /api/health", () => {
  it("returns the expected health contract with HTTP 200", async () => {
    const response = await request(createApp()).get("/api/health");
    const health: HealthCheckResponse = response.body;

    expect(response.status).toBe(200);
    expect(health).toEqual({
      status: "ok",
      service: SERVICE_NAME,
    });
  });

  it("can test the Express application without starting the production server", async () => {
    const response = await request(createApp()).get("/not-found");

    expect(response.status).toBe(404);
  });
});
