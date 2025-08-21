
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { budgets, categories, formatCurrency } from "@/lib/data";

export function BudgetOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ภาพรวมงบประมาณ</CardTitle>
        <CardDescription>ติดตามงบประมาณประจำเดือนของคุณ</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgets.map(budget => {
          const category = categories.find(c => c.id === budget.categoryId);
          const progress = (budget.spentAmount / budget.limitAmount) * 100;
          return (
            <div key={budget.id}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">{category?.name}</span>
                <span className="text-sm text-muted-foreground">
                  {formatCurrency(budget.spentAmount)} / {formatCurrency(budget.limitAmount)}
                </span>
              </div>
              <Progress value={progress} className={progress > 90 ? "[&>div]:bg-destructive" : ""} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
