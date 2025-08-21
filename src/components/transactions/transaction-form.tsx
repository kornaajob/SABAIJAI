
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { addTransactionAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { accounts, categories } from '@/lib/data';
import { ScanSlipButton } from './scan-slip-button';
import { Textarea } from '@/components/ui/textarea';

const FormSchema = z.object({
  type: z.enum(['income', 'expense'], {
    required_error: 'กรุณาเลือกประเภท',
  }),
  amount: z.coerce.number({ required_error: 'กรุณาใส่จำนวนเงิน' }).positive('จำนวนเงินต้องมากกว่า 0'),
  accountId: z.string({ required_error: 'กรุณาเลือกบัญชี' }),
  categoryId: z.string({ required_error: 'กรุณาเลือกหมวดหมู่' }),
  merchant: z.string().optional(),
  note: z.string().optional(),
  txnTime: z.string({ required_error: 'กรุณาใส่วันที่และเวลา' }),
});

type FormValues = z.infer<typeof FormSchema>;

export function TransactionForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      type: 'expense',
      txnTime: new Date().toISOString().substring(0, 16),
      merchant: '',
      note: '',
    },
  });

  const selectedType = form.watch('type');
  const filteredCategories = categories.filter(c => c.type === selectedType);

  async function onSubmit(data: FormValues) {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
         formData.append(key, String(value));
      }
    });

    const result = await addTransactionAction(formData);
    if (result.success) {
      toast({
        title: 'สำเร็จ!',
        description: result.message,
      });
      form.reset();
      setOpen(false);
    } else {
      toast({
        variant: 'destructive',
        title: 'ผิดพลาด',
        description: result.message,
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <ScanSlipButton />
        
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ประเภท</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="เลือกประเภทรายการ" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="expense">รายจ่าย</SelectItem>
                  <SelectItem value="income">รายรับ</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>จำนวนเงิน</FormLabel>
              <FormControl>
                <Input type="number" placeholder="0.00" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="accountId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>บัญชี</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="เลือกบัญชี" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {accounts.map(acc => <SelectItem key={acc.id} value={acc.id}>{acc.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>หมวดหมู่</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="เลือกหมวดหมู่" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {filteredCategories.map(cat => <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>

        <FormField
          control={form.control}
          name="merchant"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ร้านค้า/ผู้รับเงิน</FormLabel>
              <FormControl>
                <Input placeholder="เช่น 7-Eleven" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="txnTime"
          render={({ field }) => (
            <FormItem>
              <FormLabel>วันที่และเวลา</FormLabel>
              <FormControl>
                <Input type="datetime-local" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="note"
          render={({ field }) => (
            <FormItem>
              <FormLabel>บันทึกเพิ่มเติม</FormLabel>
              <FormControl>
                <Textarea placeholder="รายละเอียดเพิ่มเติม (ถ้ามี)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" variant="accent" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'กำลังบันทึก...' : 'บันทึกรายการ'}
        </Button>
      </form>
    </Form>
  );
}
