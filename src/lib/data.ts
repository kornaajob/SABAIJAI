
import type { User, Account, Category, Transaction, Merchant, Budget } from '@/lib/types';
import { ShoppingBag, Utensils, Bus, Shirt, Film, HeartPulse, Building, HandCoins, Gift } from 'lucide-react';

export const user: User = {
  id: 'user_1',
  email: 'test@example.com',
  name: 'สมชาย สบายใจ',
  locale: 'th-TH',
  currency: 'THB',
};

export const accounts: Account[] = [
  { id: 'acc_1', userId: 'user_1', name: 'เงินสด', type: 'cash', currency: 'THB', balance: 5320.50, archived: false },
  { id: 'acc_2', userId: 'user_1', name: 'บัญชี K-Bank', type: 'bank', currency: 'THB', balance: 125800.75, archived: false },
  { id: 'acc_3', userId: 'user_1', name: 'TrueMoney Wallet', type: 'ewallet', currency: 'THB', balance: 1230.00, archived: false },
  { id: 'acc_4', userId: 'user_1', name: 'บัตรเครดิต KTC', type: 'credit', currency: 'THB', balance: -15000.00, archived: false },
];

export const categories: Category[] = [
  { id: 'cat_1', userId: 'user_1', name: 'อาหาร', type: 'expense', icon: Utensils },
  { id: 'cat_2', userId: 'user_1', name: 'เดินทาง', type: 'expense', icon: Bus },
  { id: 'cat_3', userId: 'user_1', name: 'ช้อปปิ้ง', type: 'expense', icon: ShoppingBag },
  { id: 'cat_4', userId: 'user_1', name: 'เสื้อผ้า', type: 'expense', parentId: 'cat_3', icon: Shirt },
  { id: 'cat_5', userId: 'user_1', name: 'บันเทิง', type: 'expense', icon: Film },
  { id: 'cat_6', userId: 'user_1', name: 'สุขภาพ', type: 'expense', icon: HeartPulse },
  { id: 'cat_7', userId: 'user_1', name: 'ที่อยู่อาศัย', type: 'expense', icon: Building },
  { id: 'cat_8', userId: 'user_1', name: 'เงินเดือน', type: 'income', icon: HandCoins },
  { id: 'cat_9', userId: 'user_1', name: 'ของขวัญ', type: 'income', icon: Gift },
];

export const merchants: Merchant[] = [
    { id: 'merch_1', userId: 'user_1', name: '7-Eleven' },
    { id: 'merch_2', userId: 'user_1', name: 'BTS' },
    { id: 'merch_3', userId: 'user_1', name: 'Starbucks' },
    { id: 'merch_4', userId: 'user_1', name: 'Shopee' },
    { id: 'merch_5', userId: 'user_1', name: 'Netflix' },
];

const today = new Date();
const getDate = (day: number, monthOffset = 0) => {
    const date = new Date();
    date.setMonth(date.getMonth() + monthOffset);
    date.setDate(day);
    return date.toISOString();
}

export const transactions: Transaction[] = [
  { id: 'txn_1', userId: 'user_1', accountId: 'acc_2', categoryId: 'cat_8', type: 'income', amount: 50000, currency: 'THB', txnTime: getDate(1, -1), isRecurring: true, note: 'เงินเดือนเดือนที่แล้ว' },
  { id: 'txn_2', userId: 'user_1', accountId: 'acc_3', categoryId: 'cat_1', merchantId: 'merch_1', type: 'expense', amount: 89, currency: 'THB', txnTime: getDate(1), isRecurring: false, note: 'ซื้อกาแฟ' },
  { id: 'txn_3', userId: 'user_1', accountId: 'acc_3', categoryId: 'cat_2', merchantId: 'merch_2', type: 'expense', amount: 45, currency: 'THB', txnTime: getDate(2), isRecurring: false },
  { id: 'txn_4', userId: 'user_1', accountId: 'acc_4', categoryId: 'cat_4', merchantId: 'merch_4', type: 'expense', amount: 1200, currency: 'THB', txnTime: getDate(3), isRecurring: false, tags: ['เสื้อผ้าใหม่'] },
  { id: 'txn_5', userId: 'user_1', accountId: 'acc_1', categoryId: 'cat_1', merchantId: 'merch_3', type: 'expense', amount: 155, currency: 'THB', txnTime: getDate(3), isRecurring: false },
  { id: 'txn_6', userId: 'user_1', accountId: 'acc_4', categoryId: 'cat_5', merchantId: 'merch_5', type: 'expense', amount: 419, currency: 'THB', txnTime: getDate(5), isRecurring: true, note: 'ค่าบริการรายเดือน' },
  { id: 'txn_7', userId: 'user_1', accountId: 'acc_1', categoryId: 'cat_1', type: 'expense', amount: 350, currency: 'THB', txnTime: getDate(5), isRecurring: false, note: 'อาหารกลางวันกับเพื่อน' },
  { id: 'txn_8', userId: 'user_1', accountId: 'acc_2', categoryId: 'cat_7', type: 'expense', amount: 12000, currency: 'THB', txnTime: getDate(6), isRecurring: true, note: 'ค่าเช่าคอนโด' },
  { id: 'txn_9', userId: 'user_1', accountId: 'acc_3', categoryId: 'cat_1', merchantId: 'merch_1', type: 'expense', amount: 55, currency: 'THB', txnTime: getDate(7), isRecurring: false, note: 'น้ำดื่ม' },
  { id: 'txn_10', userId: 'user_1', accountId: 'acc_2', categoryId: 'cat_6', type: 'expense', amount: 800, currency: 'THB', txnTime: getDate(8), isRecurring: false, note: 'ค่าหมอ' },
  { id: 'txn_11', userId: 'user_1', accountId: 'acc_2', categoryId: 'cat_9', type: 'income', amount: 1000, currency: 'THB', txnTime: getDate(10), isRecurring: false, note: 'ของขวัญวันเกิดจากแม่' },
  { id: 'txn_12', userId: 'user_1', accountId: 'acc_4', categoryId: 'cat_3', merchantId: 'merch_4', type: 'expense', amount: 2500, currency: 'THB', txnTime: getDate(11), isRecurring: false, tags: ['ของใช้ในบ้าน'] },
];

export const budgets: Budget[] = [
    { id: 'bud_1', userId: 'user_1', name: 'งบค่าอาหาร', period: 'month', categoryId: 'cat_1', limitAmount: 8000, spentAmount: 4520.50, currency: 'THB' },
    { id: 'bud_2', userId: 'user_1', name: 'งบช้อปปิ้ง', period: 'month', categoryId: 'cat_3', limitAmount: 5000, spentAmount: 4890.00, currency: 'THB' },
    { id: 'bud_3', userId: 'user_1', name: 'งบเดินทาง', period: 'month', categoryId: 'cat_2', limitAmount: 2500, spentAmount: 1230.00, currency: 'THB' },
];

// Helper to format currency
export const formatCurrency = (amount: number, currency = 'THB') => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(amount);
};
