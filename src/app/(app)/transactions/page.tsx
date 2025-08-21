
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { transactions, categories, accounts, formatCurrency } from "@/lib/data";
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog";
import { PlusCircle } from "lucide-react";

export default function TransactionsPage() {
  const allTransactions = [...transactions].sort((a, b) => new Date(b.txnTime).getTime() - new Date(a.txnTime).getTime());

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold font-headline">รายการทั้งหมด</h1>
            <p className="text-muted-foreground">ดูและจัดการรายรับ-รายจ่ายของคุณ</p>
        </div>
        <AddTransactionDialog>
            <Button variant="accent">
                <PlusCircle className="mr-2 h-4 w-4" />
                เพิ่มรายการใหม่
            </Button>
        </AddTransactionDialog>
      </div>
      
      <Card>
          <CardHeader>
              <CardTitle>ประวัติรายการ</CardTitle>
              <CardDescription>รายการล่าสุดจะแสดงอยู่ด้านบนสุด</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>รายการ</TableHead>
                  <TableHead className="hidden md:table-cell">บัญชี</TableHead>
                  <TableHead className="hidden lg:table-cell">วันที่</TableHead>
                  <TableHead className="text-right">จำนวนเงิน</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allTransactions.map((txn) => {
                  const category = categories.find((c) => c.id === txn.categoryId);
                  const account = accounts.find((a) => a.id === txn.accountId);
                  const CategoryIcon = category?.icon;

                  return (
                    <TableRow key={txn.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-muted rounded-full">
                            {CategoryIcon && <CategoryIcon className="h-5 w-5 text-muted-foreground" />}
                          </div>
                          <div>
                            <div className="font-medium">{category?.name}</div>
                            <div className="text-sm text-muted-foreground hidden sm:block">
                                {txn.merchantId ? accounts.find(a => a.id === txn.merchantId)?.name : txn.note || 'ไม่มีรายละเอียด'}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Badge variant="outline">{account?.name}</Badge>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {new Date(txn.txnTime).toLocaleDateString("th-TH", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </TableCell>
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
    </div>
  );
}
