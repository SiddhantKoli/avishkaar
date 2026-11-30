'use client';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

export const Tabs = TabsPrimitive.Root;
export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) { return <TabsPrimitive.List className={cn('grid grid-cols-3 border-b border-line', className)} {...props}/>; }
export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) { return <TabsPrimitive.Trigger className={cn('min-h-14 px-3 sm:px-5 text-sm font-semibold text-muted border-b-[3px] border-transparent -mb-px data-[state=active]:border-navy data-[state=active]:text-navy hover:text-navy', className)} {...props}/>; }
export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) { return <TabsPrimitive.Content className={cn('pt-7 outline-none', className)} {...props}/>; }
