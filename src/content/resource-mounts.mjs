/**
 * Resources that live on another deployment but are served under
 * https://www.jerrymelvinj.com/resources/<slug>/ via a Next.js proxy rewrite.
 *
 * To mount a new one: add an entry here, then list it in src/content/resources.ts
 * with href `/resources/<slug>/`. The URL stays on jerrymelvinj.com and always
 * shows the latest deploy of the origin site.
 *
 * @type {{ slug: string; origin: string; entry: string }[]}
 */
export const resourceMounts = [
  {
    slug: "ui-ux-made-easy",
    origin: "https://website-for-uiux-version-1.vercel.app",
    entry: "/index.html",
  },
];
