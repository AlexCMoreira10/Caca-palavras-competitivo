import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { config as loadDotEnv } from "dotenv";
import { createApp } from "./app.js";
import { loadConfig } from "./config/env.js";

loadDotEnv({ path: fileURLToPath(new URL("../../../.env", import.meta.url)) });

const { port } = loadConfig();
const httpServer = createServer(createApp());
let isShuttingDown = false;

httpServer.listen(port, "0.0.0.0", () => {
  console.info(`Party Games server listening on port ${port}`);
});

function shutdown(signal: NodeJS.Signals): void {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  console.info(`${signal} received; closing server gracefully.`);

  httpServer.close((error) => {
    if (error) {
      console.error("Error while closing the server:", error);
      process.exitCode = 1;
      return;
    }

    console.info("Server closed.");
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
