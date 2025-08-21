
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { budgets, categories, formatCurrency } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function BudgetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold font-headline">งบประมาณ</h1>
            <p className="text-muted-foreground">ตั้งงบและควบคุมค่าใช้จ่ายของคุณ</p>
        </div>
        <Button variant="accent">
            <PlusCircle className="mr-2 h-4 w-4" />
            สร้างงบใหม่
        </Button>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {budgets.map(budget => {
          const category = categories.find(c => c.id === budget.categoryId);
          const progress = (budget.spentAmount / budget.limitAmount) * 100;
          const remaining = budget.limitAmount - budget.spentAmount;

          return (
            <Card key={budget.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>{budget.name}</CardTitle>
                    {category?.icon && <category.icon className="w-6 h-6 text-muted-foreground" />}
                </div>
                <CardDescription>
                  {formatCurrency(budget.spentAmount)} / <span className="font-semibold">{formatCurrency(budget.limitAmount)}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={progress} className={`h-3 ${progress > 90 ? "[&>div]:bg-destructive" : ""}`} />
                <p className="text-sm text-muted-foreground mt-2">
                  {remaining >= 0 
                    ? `เหลือ ${formatCurrency(remaining)}`
                    : `เกินงบ ${formatCurrency(Math.abs(remaining))}`
                  }
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
