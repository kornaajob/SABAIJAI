
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Pie, PieChart, Cell } from "recharts";
import { categories, transactions, formatCurrency } from "@/lib/data";

export function ExpenseChart() {
  const currentMonth = new Date().getMonth();
  
  const expenseData = categories
    .filter(c => c.type === 'expense')
    .map(category => {
      const total = transactions
        .filter(t => t.categoryId === category.id && new Date(t.txnTime).getMonth() === currentMonth)
        .reduce((sum, t) => sum + t.amount, 0);
      return {
        name: category.name,
        value: total,
        fill: `hsl(var(--chart-${(parseInt(category.id.split('_')[1])) % 5 + 1}))`,
      };
    })
    .filter(item => item.value > 0);

  const chartConfig = Object.fromEntries(
    expenseData.map((item, index) => [
      item.name,
      {
        label: item.name,
        color: `hsl(var(--chart-${index + 1}))`,
      },
    ])
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>สรุปรายจ่ายเดือนนี้</CardTitle>
        <CardDescription>รายจ่ายตามหมวดหมู่</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="name" hideLabel />}
            />
            <Pie data={expenseData} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={5}>
               {expenseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
