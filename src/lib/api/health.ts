import { gatewayApiUrl } from "@/lib/env";
import { healthStatusSchema, type HealthStatus } from "@/lib/schemas/health";

export async function fetchGatewayHealth(): Promise<HealthStatus> {
  const response = await fetch(`${gatewayApiUrl}/health`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Gateway health check failed with status ${response.status}`);
  }

  const body = await response.text();
  return healthStatusSchema.parse(body);
}
