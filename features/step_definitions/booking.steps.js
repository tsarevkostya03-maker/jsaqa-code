const puppeteer = require("puppeteer");
const chai = require("chai");
const expect = chai.expect;
const {
  Given,
  When,
  Then,
  Before,
  After,
  setDefaultTimeout,
} = require("@cucumber/cucumber");
const path = require("path");
const {
  selectDayAndSession,
  selectSeat,
  isBookingDisabled,
  getText,
} = require("../../lib/commands.js");

setDefaultTimeout(60 * 1000);

Before(async function () {
  const browser = await puppeteer.launch({
    headless: false,
    slowMo: 50,
    executablePath: path.resolve(
      __dirname,
      "../../chrome/win64-158.0.8127.91/chrome-win64/chrome.exe"
    ),
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  this.browser = browser;
  this.page = page;
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});

Given("user is on booking page", async function () {
  await this.page.goto("https://qamid.tmweb.ru/client/index.php", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
});

When("user selects day {string} and session", async function (dayIndex) {
  await selectDayAndSession(this.page, parseInt(dayIndex), 0);
});

When(
  "user selects seat in row {string} seat {string}",
  async function (row, seat) {
    await selectSeat(this.page, parseInt(row), parseInt(seat));
  }
);

When("user clicks {string}", async function (buttonText) {
  await this.page.click(".acceptin-button");
});

Then("user sees confirmation page", async function () {
  await this.page.waitForSelector(".ticket__check-title", { visible: true });
  const title = await getText(this.page, ".ticket__check-title");
  expect(title).to.contain("Вы выбрали билеты");
});

Then("booking button should be disabled", async function () {
  const disabled = await isBookingDisabled(this.page);
  expect(disabled).to.be.true;
});