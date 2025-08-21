
export interface User {
  id: string;
  email: string;
  name: string;
  locale: string;
  currency: string;
}

export interface Account {
  id: string;
  userId: string;
  name: string;
  type: 'cash' | 'bank' | 'ewallet' | 'credit';
  currency: string;
  balance: number;
  archived: boolean;
}

export interface Category {
  id: string;
  userId: string;
  name: string;
  type: 'income' | 'expense';
  parentId?: string;
  icon?: React.ElementType;
}

export interface Merchant {
  id: string;
  userId: string;
  name: string;
}

export interface Transaction {
  id: string;
  userId: string;
  accountId: string;
  categoryId: string;
  merchantId?: string;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  currency: string;
  fxRate?: number;
  note?: string;
  txnTime: string;
  isRecurring: boolean;
  attachmentUrl?: string;
  tags?: string[];
}

export interface Budget {
    id: string;
    userId: string;
    name: string;
    period: 'month' | 'quarter' | 'year';
    categoryId: string;
    limitAmount: number;
    currency: string;
    spentAmount: number;
}
