import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";

const toolkit = [
  {
    category: "Design",
    items: ["Figma variables & auto layout", "Design tokens", "Wireframing & usability testing", "Adobe CC", "Rive"],
  },
  {
    category: "Front-end",
    items: ["React & Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI", "Git & CI/CD"],
  },
  {
    category: "Practice",
    items: ["E-commerce funnels", "WCAG 2.1 AAA", "Multi-channel auth", "RTL & geospatial UX"],
  },
];

export function Philosophy() {
  return (
    <section id="about" className="scroll-mt-20 pt-section">
      <div className="smp-container">
        <div className="smp-block bg-block-cream">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="smp-eyebrow mb-6">My story · {siteConfig.location}</p>
              <blockquote className="text-[30px] font-book leading-[1.15] tracking-[-0.6px] md:text-[44px]">
                &ldquo;I don&apos;t always know where a design is going when I start. Somewhere in the middle, it
                finds its shape. That&apos;s the part I live for.&rdquo;
              </blockquote>
              <div className="mt-8 max-w-2xl space-y-4 text-body">
                <p>
                  I got into UI/UX quietly, without a grand plan. I learned design systems first — the boring but
                  necessary kind — then slowly learned when to break them. Over time I found myself designing and
                  building together, not separately. One fed the other.
                </p>
                <p>
                  I studied English with Communication Studies at Christ University, Bengaluru, and you&apos;ll find
                  me at design critiques, meetups and hackathons around the city.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="smp-btn-primary">
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="smp-btn-secondary !ring-0">
                  GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg bg-canvas p-6 md:p-8">
                <p className="smp-caption">Toolkit</p>
                <div className="mt-6 space-y-6">
                  {toolkit.map((group) => (
                    <div key={group.category}>
                      <h3 className="text-body-sm font-semibold">{group.category}</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li key={item} className="smp-chip">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
