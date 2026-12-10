import { test, expect } from "@playwright/test";

test.describe("Home", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders the hero and every section", async ({ page }) => {
    await expect(page).toHaveTitle(/Jerry Melvin J/);
    await expect(page.locator("h1")).toContainText("Jerry Melvin J");
    await expect(page.locator("h1")).toContainText("I design complex digital products");
    for (const id of ["#hero", "#work", "#capabilities", "#about", "#resources", "#faq", "#contact"]) {
      await expect(page.locator(id)).toBeAttached();
    }
  });

  test("uses the light theme", async ({ page }) => {
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe("rgb(255, 255, 255)");
  });

  test("lists all four case studies linking to their pages", async ({ page }) => {
    const cards = page.locator("#work article");
    await expect(cards).toHaveCount(4);
    await cards.first().locator("h3 a").click();
    await expect(page).toHaveURL(/\/work\/ecommerce-checkout-architecture$/);
  });

  test("FAQ accordion toggles", async ({ page }) => {
    await expect(page.getByText("I am based in Bengaluru, Karnataka, India")).toBeVisible();
    await page.getByRole("button", { name: "What is your primary design specialization?" }).click();
    await expect(page.getByText("My core expertise centers on high-impact E-Commerce")).toBeVisible();
  });

  test("primary nav reaches Resources", async ({ page }) => {
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Resources" }).click();
    await expect(page).toHaveURL(/\/resources$/);
    await expect(page.locator("h1")).toContainText("Giving back");
  });

  test("contact email is present", async ({ page }) => {
    await expect(page.locator("a[href='mailto:jerrymelvinj@gmail.com']").first()).toBeAttached();
  });
});

test.describe("Resources", () => {
  test("listing shows UI/UX Made Easy linking to its mounted path", async ({ page }) => {
    await page.goto("/resources");
    const card = page.getByRole("link", { name: /UI\/UX Made Easy/ });
    await expect(card).toBeVisible();
    await expect(card).toHaveAttribute("href", "/resources/ui-ux-made-easy/");
  });

  test("category filter narrows the list", async ({ page }) => {
    await page.goto("/resources");
    await page.getByRole("button", { name: /^Education/ }).click();
    await expect(page.getByRole("button", { name: /^Education/ })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText(/Showing \d+ of \d+/)).toBeVisible();
    await expect(page.getByRole("link", { name: /My Design & Build Stack/ })).toHaveCount(0);
  });

  test("My Design & Build Stack is a quick tool that opens in a new tab", async ({ page }) => {
    await page.goto("/resources");
    await page.getByRole("button", { name: /^Quick tools/ }).click();
    const card = page.getByRole("link", { name: /My Design & Build Stack/ });
    await expect(card).toHaveAttribute("href", "/tools-compilation");
    await expect(card).toHaveAttribute("target", "_blank");
  });

  test("trailing slashes are normalised", async ({ request }) => {
    const plp = await request.get("/resources/", { maxRedirects: 0 });
    expect(plp.status()).toBe(308);
    expect(plp.headers()["location"]).toMatch(/\/resources$/);

    const mounted = await request.get("/resources/ui-ux-made-easy", { maxRedirects: 0 });
    expect(mounted.status()).toBe(308);
    expect(mounted.headers()["location"]).toMatch(/\/resources\/ui-ux-made-easy\/$/);
  });
});

test("case study page renders in light mode", async ({ page }) => {
  await page.goto("/work/multichannel-identity-architecture");
  await expect(page.locator("h1")).toContainText("Multi-Channel Identity");
  await expect(page.getByRole("link", { name: /Back to Selected Work/i })).toBeVisible();
});
