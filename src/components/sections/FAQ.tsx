import * as React from "react";
import { Plus } from "lucide-react";
import { faqItems } from "@/content/faq";

/**
 * Native <details>/<summary> instead of a JS accordion: every answer is in the server-rendered HTML
 * (the Radix accordion unmounted closed answers), so crawlers and AI answer engines can read all of them.
 * Keyboard and screen-reader support come from the browser.
 */
export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 pt-section" aria-labelledby="faq-heading">
      <div className="smp-container">
        <div className="smp-block bg-block-lime">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="smp-eyebrow mb-4">FAQ</p>
              <h2 id="faq-heading" className="text-[36px] font-book leading-[1.08] tracking-[-0.7px] md:text-[48px]">
                Questions, answered.
              </h2>
              <p className="mt-4 text-body">Who I am, what I do, and how to work with me.</p>
            </div>

            <div className="space-y-2 lg:col-span-8">
              {faqItems.map((item, i) => (
                <details key={item.id} id={item.id} open={i === 0} className="group rounded-md bg-canvas">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 text-left text-body font-semibold md:px-6 md:py-5 md:text-body-lg [&::-webkit-details-marker]:hidden">
                    <h3 className="font-semibold">{item.question}</h3>
                    <Plus
                      className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                      aria-hidden
                    />
                  </summary>
                  <p className="max-w-2xl px-5 pb-5 text-body-sm md:px-6 md:pb-6 md:text-body">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
