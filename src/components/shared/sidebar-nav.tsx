
'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Wallet,
  ArrowRightLeft,
  CirclePercent,
  BarChart3,
  Settings,
  PlusCircle,
  PiggyBank,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { AddTransactionDialog } from '@/components/transactions/add-transaction-dialog';

const menuItems = [
  { href: '/dashboard', label: 'แดชบอร์ด', icon: LayoutDashboard },
  { href: '/transactions', label: 'รายการ', icon: ArrowRightLeft },
  { href: '/budgets', label: 'งบประมาณ', icon: CirclePercent },
  { href: '/reports', label: 'รายงาน', icon: BarChart3 },
  { href: '/accounts', label: 'บัญชี', icon: Wallet },
  { href: '/settings', label: 'ตั้งค่า', icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <PiggyBank className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold font-headline">สบายใจ สตางค์</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <AddTransactionDialog>
          <Button variant="accent" size="lg" className="w-full">
            <PlusCircle className="mr-2" />
            เพิ่มรายการ
          </Button>
        </AddTransactionDialog>
        
        <SidebarMenu className="mt-8">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  className="text-base"
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        {/* Can add user profile here later */}
      </SidebarFooter>
    </Sidebar>
  );
}
