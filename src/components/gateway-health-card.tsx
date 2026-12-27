"use client";

import { useQuery } from "@tanstack/react-query";
import { Activity, CircleAlert, CircleCheck } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { fetchGatewayHealth } from "@/lib/api/health";
import { useHealthStore } from "@/stores/health-store";

export function GatewayHealthCard() {
  const setStatus = useHealthStore((state) => state.setStatus);
  const storedStatus = useHealthStore((state) => state.status);

  const query = useQuery({
    queryKey: ["gateway-health"],
    queryFn: fetchGatewayHealth,
  });

  useEffect(() => {
    if (query.data) {
      setStatus(query.data);
    }
  }, [query.data, setStatus]);

  const status = query.data ?? storedStatus;

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-4" />
          Gateway API
        </CardTitle>
        <CardDescription>
          สถานะนี้มาจาก `GET /health` ของ Gateway API เพื่อยืนยันว่าโครงพร้อมเริ่มงานแบบ TDD
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          {query.isError ? (
            <CircleAlert className="size-4 text-destructive" />
          ) : (
            <CircleCheck className="size-4" />
          )}
          <span>
            {query.isPending
              ? "กำลังตรวจสถานะ..."
              : query.isError
                ? "เชื่อม Gateway API ไม่ได้"
                : status}
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={() => query.refetch()}>
          ตรวจอีกครั้ง
        </Button>
      </CardContent>
    </Card>
  );
}
