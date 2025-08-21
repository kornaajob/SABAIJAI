
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">ตั้งค่า</h1>
        <Card className="flex flex-col items-center justify-center text-center p-12 border-dashed">
            <CardHeader>
                <div className="mx-auto bg-muted p-4 rounded-full">
                    <Settings className="w-12 h-12 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4">หน้าตั้งค่ากำลังจะมาเร็วๆ นี้</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    ปรับแต่งโปรไฟล์, ความปลอดภัย, และการตั้งค่าอื่นๆ ของแอปได้ที่นี่
                </p>
            </CardContent>
        </Card>
    </div>
  );
}
