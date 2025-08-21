
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet } from "lucide-react";

export default function AccountsPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">บัญชี</h1>
        <Card className="flex flex-col items-center justify-center text-center p-12 border-dashed">
            <CardHeader>
                <div className="mx-auto bg-muted p-4 rounded-full">
                    <Wallet className="w-12 h-12 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4">หน้าจัดการบัญชีกำลังจะมาเร็วๆ นี้</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    คุณจะสามารถเพิ่ม แก้ไข และจัดการบัญชีทั้งหมดของคุณได้ที่นี่
                </p>
            </CardContent>
        </Card>
    </div>
  );
}
