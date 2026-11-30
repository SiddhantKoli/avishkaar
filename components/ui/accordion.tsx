'use client';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Accordion = AccordionPrimitive.Root;
export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) { return <AccordionPrimitive.Item className={cn('border-b border-line', className)} {...props}/>; }
export function AccordionTrigger({ children, className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) { return <AccordionPrimitive.Header><AccordionPrimitive.Trigger className={cn('w-full flex items-center justify-between gap-4 py-4 text-left font-semibold text-navy [&[data-state=open]>svg]:rotate-180', className)} {...props}>{children}<ChevronDown className="shrink-0 transition-transform" size={18}/></AccordionPrimitive.Trigger></AccordionPrimitive.Header>; }
export function AccordionContent({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) { return <AccordionPrimitive.Content className={cn('overflow-hidden pb-5 text-sm leading-6 text-muted', className)} {...props}/>; }
