import { test, expect } from "../../pageObjects/pageFixture";
import { assertNoBrokenLinks } from "../helpers/assertNoBrokenLinks";

test.describe("search page", () => {
  test.beforeEach(async ({ searchPage }) => {
    await searchPage.open();
  });

  test("title is correct", async ({ searchPage }) => {
    await expect(searchPage.page).toHaveTitle("Search | Acme Store");
  });

  test("product cards are visible", async ({ searchPage }) => {
    await expect(searchPage.productCards).toHaveCount(18);
    for (let productContainer of await searchPage.productCards.all()) {
      await expect(productContainer).toBeVisible();
    }
  });

  test("nav bar components are visible", async ({ searchPage }) => {
    await expect(searchPage.navBar.host).toBeVisible();
    for (let link of Object.values(searchPage.navBar.links)) {
      await expect(link).toBeVisible();
    }
    await expect(searchPage.navBar.openCartButton).toBeVisible();
    await expect(searchPage.navBar.searchInput).toBeVisible();
  });

  test("footer components are visible", async ({ searchPage }) => {
    await expect(searchPage.footer.host).toBeVisible();
    for (let link of Object.values(searchPage.footer.links)) {
      await expect(link).toBeVisible();
    }
  });

  test("has no broken links", async ({ searchPage }) => {
    await assertNoBrokenLinks(searchPage.page);
  });
});
