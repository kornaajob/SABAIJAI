
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { transactions, categories, accounts, formatCurrency } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function RecentTransactions() {
  const recentTxns = transactions.slice(0, 10).sort((a,b) => new Date(b.txnTime).getTime() - new Date(a.txnTime).getTime());

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>รายการล่าสุด</CardTitle>
        <CardDescription>แสดง 10 รายการล่าสุดของคุณ</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>หมวดหมู่</TableHead>
              <TableHead className="hidden sm:table-cell">บัญชี</TableHead>
              <TableHead className="text-right">จำนวน</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTxns.map(txn => {
              const category = categories.find(c => c.id === txn.categoryId);
              const account = accounts.find(a => a.id === txn.accountId);
              const CategoryIcon = category?.icon;

              return (
                <TableRow key={txn.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {CategoryIcon && <CategoryIcon className="h-5 w-5 text-muted-foreground" />}
                      <div className="font-medium">{category?.name}</div>
                    </div>
                    {txn.note && <div className="text-xs text-muted-foreground mt-1 hidden sm:block">{txn.note}</div>}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{account?.name}</TableCell>
                  <TableCell className={`text-right font-semibold ${txn.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.type === 'income' ? '+' : '-'} {formatCurrency(txn.amount)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
