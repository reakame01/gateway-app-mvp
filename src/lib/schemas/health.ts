import { z } from "zod";

export const healthStatusSchema = z.enum(["Healthy", "Degraded", "Unhealthy"]);

export type HealthStatus = z.infer<typeof healthStatusSchema>;
