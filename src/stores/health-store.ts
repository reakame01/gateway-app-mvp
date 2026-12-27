import { create } from "zustand";
import type { HealthStatus } from "@/lib/schemas/health";

type HealthState = {
  status: HealthStatus | "unknown";
  setStatus: (status: HealthStatus | "unknown") => void;
};

export const useHealthStore = create<HealthState>((set) => ({
  status: "unknown",
  setStatus: (status) => set({ status }),
}));
