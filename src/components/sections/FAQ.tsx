"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqItems } from "@/content/faq";

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 pt-section">
      <div className="smp-container">
        <div className="smp-block bg-block-lime">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="smp-eyebrow mb-4">FAQ</p>
              <h2 className="text-[36px] font-book leading-[1.08] tracking-[-0.7px] md:text-[48px]">
                Questions, answered.
              </h2>
              <p className="mt-4 text-body">How I work, where I work from, and what I bring to a team.</p>
            </div>

            <AccordionPrimitive.Root type="single" collapsible defaultValue="faq-1" className="space-y-2 lg:col-span-8">
              {faqItems.map((item) => (
                <AccordionPrimitive.Item key={item.id} value={item.id} className="rounded-md bg-canvas">
                  <AccordionPrimitive.Header>
                    <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 px-5 py-4 text-left text-body font-semibold md:px-6 md:py-5 md:text-body-lg md:font-semibold">
                      {item.question}
                      <Plus
                        className="h-5 w-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45"
                        aria-hidden
                      />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <p className="max-w-2xl px-5 pb-5 text-body-sm md:px-6 md:pb-6 md:text-body">{item.answer}</p>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              ))}
            </AccordionPrimitive.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
