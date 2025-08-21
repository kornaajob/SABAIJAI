
import { SummaryCards } from '@/components/dashboard/summary-cards';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { BudgetOverview } from '@/components/dashboard/budget-overview';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">แดชบอร์ด</h1>
      
      <SummaryCards />

      <div className="grid gap-6 lg:grid-cols-3">
        <RecentTransactions />
        <div className="space-y-6">
          <ExpenseChart />
          <BudgetOverview />
        </div>
      </div>
    </div>
  );
}
