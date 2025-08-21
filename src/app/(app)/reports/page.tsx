
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">รายงาน</h1>
        <Card className="flex flex-col items-center justify-center text-center p-12 border-dashed">
            <CardHeader>
                <div className="mx-auto bg-muted p-4 rounded-full">
                    <BarChart3 className="w-12 h-12 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4">หน้ารายงานกำลังจะมาเร็วๆ นี้</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    เรากำลังพัฒนาหน้าแสดงผลรายงานและข้อมูลเชิงลึกทางการเงินของคุณ
                </p>
            </CardContent>
        </Card>
    </div>
  );
}
