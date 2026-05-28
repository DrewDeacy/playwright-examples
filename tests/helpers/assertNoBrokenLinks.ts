import { expect, type Page } from "@playwright/test";

const SKIPPED_HREF_PREFIXES = ["#", "mailto:", "tel:", "javascript:"];

export async function assertNoBrokenLinks(page: Page) {
  const hrefs = await page.getByRole("link").evaluateAll((links) =>
    links
      .map((link) => link.getAttribute("href"))
      .filter((href): href is string => Boolean(href))
  );

  const uniqueHrefs = [
    ...new Set(
      hrefs.filter(
        (href) =>
          !SKIPPED_HREF_PREFIXES.some((prefix) => href.startsWith(prefix))
      )
    ),
  ];

  await Promise.all(
    uniqueHrefs.map(async (href) => {
      const response = await page.request.get(href, { timeout: 15_000 });
      expect(response.status(), `broken link: ${href}`).toBe(200);
    })
  );
}
