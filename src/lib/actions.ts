
'use server';

import { scanSlipOCR } from '@/ai/flows/scan-slip-ocr';
import type { Transaction } from '@/lib/types';
import { z } from 'zod';

const AddTransactionInputSchema = z.object({
  type: z.enum(['income', 'expense', 'transfer']),
  amount: z.coerce.number().positive('จำนวนเงินต้องเป็นบวก'),
  accountId: z.string().min(1, 'กรุณาเลือกบัญชี'),
  categoryId: z.string().min(1, 'กรุณาเลือกหมวดหมู่'),
  merchant: z.string().optional(),
  note: z.string().optional(),
  txnTime: z.string().datetime(),
});

export async function addTransactionAction(formData: FormData) {
  try {
    const data = Object.fromEntries(formData);
    const validatedData = AddTransactionInputSchema.parse(data);
    
    // Here you would typically save to a database.
    // For this demo, we'll just log it.
    console.log('New transaction added:', validatedData);

    return { success: true, message: 'บันทึกรายการสำเร็จ!' };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, message: 'ข้อมูลไม่ถูกต้อง', errors: error.flatten().fieldErrors };
    }
    return { success: false, message: 'เกิดข้อผิดพลาดในการบันทึก' };
  }
}

export async function scanSlipAction(slipDataUri: string) {
    if (!slipDataUri) {
        return { success: false, message: 'ไม่พบข้อมูลรูปภาพ' };
    }

    try {
        const result = await scanSlipOCR({ slipDataUri });
        return { success: true, data: result };
    } catch (error) {
        console.error('Error scanning slip:', error);
        return { success: false, message: 'ไม่สามารถสแกนสลิปได้' };
    }
}
