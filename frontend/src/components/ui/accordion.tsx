"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDownIcon } from "lucide-react"
import Image from "next/image";

import { cn } from "@/lib/utils"

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("bg-[#F5F5F5] rounded-[0.625rem] overflow-hidden", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
  data-slot="accordion-trigger"
  className={cn(
    "pl-5 pr-5 pt-5 pb-[10px] bg-[#F5F5F5] cursor-pointer flex flex-1 items-start justify-between gap-4 rounded-[0.625rem] py-4 text-left text-sm font-medium transition-all outline-none   disabled:opacity-50 focus-visible:ring-[3px] focus-visible:border-ring focus-visible:ring-ring/50 [&[data-state=open]>div>svg]:rotate-180",
    className
  )}
  {...props}
>
  {children}

  <div className='h-[30px] w-[30px] bg-[#FF4C07] rounded-[0.625rem] flex items-center justify-center'>
    <ChevronDownIcon className="text-white size-4 transition-transform duration-200" />
  </div>
</AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className=" bg-[#F5F5F5] data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm rounded-[0.625rem]" 
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
