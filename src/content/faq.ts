import { FAQItem } from "@/types";

/**
 * Written for answer engines (Google AI Overviews, ChatGPT, Perplexity, Gemini) as well as people:
 * - questions phrased the way people actually ask them, including the full name for entity matching
 * - the first sentence of every answer is a complete, quotable answer on its own
 * - only facts the rest of the site can back up (no metrics, titles or clients that aren't shown)
 * The same items render as visible HTML and as FAQPage JSON-LD on the homepage, so they always match.
 */
export const faqItems: FAQItem[] = [
  {
    id: "faq-who",
    question: "Who is Jerry Melvin J?",
    answer:
      "Jerry Melvin J is a product designer based in Bengaluru, India, who designs e-commerce journeys — from product listing to checkout and payment — and builds the front-end in React and Next.js. Jerry studied English with Communication Studies at Christ University, taught graphic design, then moved from graphic design into UI/UX and product design.",
    category: "About",
  },
  {
    id: "faq-specialise",
    question: "What does Jerry Melvin J specialise in?",
    answer:
      "E-commerce UX: product listing and product pages, cart, checkout, and payment-failure states. Alongside that: passwordless sign-in for older or less technical shoppers, accessible design systems built with Figma variables and design tokens, and front-end UI that ships.",
    category: "Specialisation",
  },
  {
    id: "faq-code",
    question: "Do you write code as well as design?",
    answer:
      "Yes. I design in Figma and build front-ends in HTML, CSS, React, Next.js and Tailwind CSS, using AI coding tools such as Claude Code to move faster. Eden & Blooms, an event decor studio site, is one example: I designed it, built it and deployed it on Vercel myself.",
    category: "Design + code",
  },
  {
    id: "faq-projects",
    question: "What projects have you worked on?",
    answer:
      "The OMRON Healthcare brandshop in India (shopping journey from listing to payment, plus passwordless sign-in), address capture for an e-commerce platform in the UAE, and the Eden & Blooms studio site. Each has a case study on this site showing the problem, the trade-offs and what shipped.",
    category: "Work",
  },
  {
    id: "faq-tools",
    question: "What tools do you use?",
    answer:
      "Design: Figma (variables, auto layout, design tokens) and Adobe Creative Cloud. Front-end: React, Next.js, TypeScript, Tailwind CSS, Framer Motion and Git. For motion walkthroughs of my work: Remotion.",
    category: "Tools",
  },
  {
    id: "faq-process",
    question: "How does a project with you work?",
    answer:
      "It starts with the flow that's failing and the business goal behind it. From there: a quick audit, wireframes, a high-fidelity design in Figma, edge states (errors, timeouts, empty states), and a handoff with specs and tokens — or I build the front-end myself.",
    category: "Process",
  },
  {
    id: "faq-location",
    question: "Where are you based, and do you work remotely?",
    answer:
      "I'm in Bengaluru, Karnataka, India (IST, UTC+5:30). I work on-site, hybrid or remote, and my OMRON work went through review with teams in India, the US and Japan.",
    category: "Location",
  },
  {
    id: "faq-contact",
    question: "How can I contact Jerry Melvin J?",
    answer:
      "Email jerrymelvinj@gmail.com or message on LinkedIn (in/jerrymelvinjm). The contact page at jerrymelvinj.com/contact has both. I reply within 24 hours.",
    category: "Contact",
  },
];
