const { clickElement, putText, getText } = require("./lib/commands.js");
const { generateName } = require("./lib/util.js");

describe("Netology.ru tests", () => {
  let page;

  beforeEach(async () => {
    page = await browser.newPage();
  }, 30000);

  afterEach(async () => {
    await page.close();
  }, 30000);

  describe("Start page: main", () => {
    beforeEach(async () => {
      await page.goto("https://netology.ru");
    }, 30000);

    test("The first test'", async () => {
      const title = await page.title();
      console.log("Page title: " + title);
      await clickElement(page, "header a + a");
      const title2 = await page.title();
      console.log("Page title: " + title2);
      const pageList = await browser.newPage();
      await pageList.goto("https://netology.ru/navigation");
      await pageList.waitForSelector("h1");
      await pageList.close();
    }, 40000);

    test("The first link text 'Медиа Нетологии'", async () => {
      const actual = await getText(page, "header a + a");
      expect(actual).toContain("Медиа Нетологии");
    }, 20000);

    test("The first link leads on 'Медиа' page", async () => {
      await clickElement(page, "header a + a");
      const title = await page.title();
      expect(title).toContain("Медиа");
    }, 45000);
  });

  describe("Start page: /navigation", () => {
    beforeEach(async () => {
      await page.goto("https://netology.ru/navigation");
    }, 30000);

    test("Should look for a course", async () => {
      await putText(page, "input", "инженер по тестированию");
      const names = await page.$$eval("a[data-name]", (links) =>
        links.map((l) => l.textContent.trim())
      );
      expect(names.some((name) => name.includes("Инженер по тестированию"))).toBe(true);
    }, 40000);
  });

  describe("Start page: sign_in modal", () => {
    beforeEach(async () => {
      await page.goto("https://netology.ru/?modal=sign_in");
    }, 30000);

    test("Should show sign_in modal", async () => {
      const modal = await page.$('[class*="modal"]');
      expect(modal).not.toBeNull();
    }, 20000);
  });

  describe("Start page: /media", () => {
    beforeEach(async () => {
      await page.goto("https://netology.ru/media");
    }, 30000);

    test("Media page loaded", async () => {
      const title = await page.title();
      expect(title).toContain("Нетология");
    }, 20000);
  });

  describe("Start page: /navigation (professions)", () => {
    beforeEach(async () => {
      await page.goto("https://netology.ru/navigation");
    }, 30000);

    test("Navigation page has h1 heading", async () => {
      await page.waitForSelector("h1", { timeout: 30000 });
      const h1 = await getText(page, "h1");
      expect(h1.length).toBeGreaterThan(0);
    }, 40000);
  });

  describe("Start page: /blog", () => {
    beforeEach(async () => {
      await page.goto("https://netology.ru/blog");
    }, 30000);

    test("Blog page title contains 'Медиа'", async () => {
      const title = await page.title();
      expect(title).toContain("Медиа");
    }, 20000);
  });
});