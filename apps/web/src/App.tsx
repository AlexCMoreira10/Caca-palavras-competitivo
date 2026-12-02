import { useCallback, useEffect, useState } from "react";
import { SERVICE_NAME, type HealthCheckResponse } from "@party-games/shared";

type BackendStatus = "loading" | "available" | "unavailable";

function isHealthCheckResponse(value: unknown): value is HealthCheckResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "status" in value &&
    value.status === "ok" &&
    "service" in value &&
    value.service === SERVICE_NAME
  );
}

async function fetchHealth(): Promise<HealthCheckResponse> {
  const response = await fetch("/api/health");

  if (!response.ok) {
    throw new Error(`O backend respondeu com HTTP ${response.status}.`);
  }

  const body: unknown = await response.json();

  if (!isHealthCheckResponse(body)) {
    throw new Error("O backend retornou uma resposta de saúde inválida.");
  }

  return body;
}

type CheckResult =
  { status: "available"; errorMessage: null } | { status: "unavailable"; errorMessage: string };

async function getBackendStatus(): Promise<CheckResult> {
  try {
    await fetchHealth();
    return { status: "available", errorMessage: null };
  } catch (error) {
    return {
      status: "unavailable",
      errorMessage: error instanceof Error ? error.message : "Não foi possível contatar o backend.",
    };
  }
}

export default function App() {
  const [status, setStatus] = useState<BackendStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const checkBackend = useCallback(async () => {
    setStatus("loading");
    setErrorMessage(null);
    const result = await getBackendStatus();
    setStatus(result.status);
    setErrorMessage(result.errorMessage);
  }, []);

  useEffect(() => {
    let active = true;

    void getBackendStatus().then((result) => {
      if (active) {
        setStatus(result.status);
        setErrorMessage(result.errorMessage);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>Party Games</h1>
      <p>Ambiente de desenvolvimento</p>
      <section aria-live="polite">
        <h2>Comunicação com o backend</h2>
        <p>
          {status === "loading" && "Verificando disponibilidade do servidor..."}
          {status === "available" && "Servidor disponível"}
          {status === "unavailable" && "Servidor indisponível"}
        </p>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        <button type="button" onClick={() => void checkBackend()} disabled={status === "loading"}>
          Verificar novamente
        </button>
      </section>
    </main>
  );
}
