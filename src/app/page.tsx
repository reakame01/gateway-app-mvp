import { GatewayHealthCard } from "@/components/gateway-health-card";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="flex w-full max-w-lg flex-col gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            โครงหน้าบ้านพร้อมแล้ว หน้าจ่ายเงินจริงจะถูกเพิ่มใน phase ถัดไป โดยยอดและผลจ่ายมาจาก backend เท่านั้น
          </p>
        </div>
        <GatewayHealthCard />
      </div>
    </main>
  );
}
