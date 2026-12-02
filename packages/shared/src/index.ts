export const SERVICE_NAME = "party-games-server";

export interface HealthCheckResponse {
  status: "ok";
  service: typeof SERVICE_NAME;
}
