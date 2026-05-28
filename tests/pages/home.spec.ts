import { test, expect } from "../../pageObjects/pageFixture";
import { assertNoBrokenLinks } from "../helpers/assertNoBrokenLinks";

test.describe("home page", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test("title is correct", async ({ homePage }) => {
    await expect(homePage.page).toHaveTitle("Acme Store");
  });

  test("product cards are visible", async ({ homePage }) => {
    await expect(homePage.productContainers).toHaveCount(3);
    for (let productContainer of await homePage.productContainers.all()) {
      await expect(productContainer).toBeVisible();
    }

    await expect(homePage.carouselItems).toHaveCount(12);
    for (let carouselItem of await homePage.carouselItems.all()) {
      await expect(carouselItem).toBeVisible();
    }
  });

  test("nav bar components are visible", async ({ homePage }) => {
    await expect(homePage.navBar.host).toBeVisible();
    for (let link of Object.values(homePage.navBar.links)) {
      await expect(link).toBeVisible();
    }
    await expect(homePage.navBar.openCartButton).toBeVisible();
    await expect(homePage.navBar.searchInput).toBeVisible();
  });

  test("footer components are visible", async ({ homePage }) => {
    await expect(homePage.footer.host).toBeVisible();
    for (let link of Object.values(homePage.footer.links)) {
      await expect(link).toBeVisible();
    }
  });

  test("has no broken links", async ({ homePage }) => {
    await assertNoBrokenLinks(homePage.page);
  });
});
