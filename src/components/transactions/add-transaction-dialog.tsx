
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription
} from '@/components/ui/dialog';
import { TransactionForm } from './transaction-form';

export function AddTransactionDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>เพิ่มรายการใหม่</DialogTitle>
          <DialogDescription>
            กรอกรายละเอียดรายรับ-รายจ่ายของคุณ หรือใช้ AI สแกนสลิปเพื่อความรวดเร็ว
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <TransactionForm setOpen={setOpen} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
