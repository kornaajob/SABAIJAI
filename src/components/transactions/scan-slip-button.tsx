
'use client';

import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { scanSlipAction } from '@/lib/actions';
import { Camera, Loader2 } from 'lucide-react';
import type { ScanSlipOCROutput } from '@/ai/flows/scan-slip-ocr';

export function ScanSlipButton() {
  const [isLoading, setIsLoading] = useState(false);
  const { setValue } = useFormContext();
  const { toast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      const result = await scanSlipAction(base64);

      if (result.success && result.data) {
        const { amount, date, merchant } = result.data as ScanSlipOCROutput;
        if (amount) setValue('amount', amount, { shouldValidate: true });
        if (date) setValue('txnTime', new Date(date).toISOString().substring(0, 16), { shouldValidate: true });
        if (merchant) setValue('merchant', merchant, { shouldValidate: true });
        toast({ title: 'สแกนสลิปสำเร็จ!', description: 'ข้อมูลถูกเติมในฟอร์มแล้ว' });
      } else {
        toast({ variant: 'destructive', title: 'เกิดข้อผิดพลาด', description: result.message });
      }
      setIsLoading(false);
    };
    reader.onerror = () => {
        toast({ variant: 'destructive', title: 'เกิดข้อผิดพลาด', description: 'ไม่สามารถอ่านไฟล์ได้' });
        setIsLoading(false);
    }
  };

  return (
    <>
      <Input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Camera className="mr-2 h-4 w-4" />
        )}
        สแกนสลิปด้วย AI
      </Button>
    </>
  );
}
