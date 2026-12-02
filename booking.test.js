const {
  selectDayAndSession,
  selectSeat,
  isBookingDisabled,
} = require("./lib/commands.js");

describe("Бронирование билетов на qamid.tmweb.ru", () => {
  beforeEach(async () => {
    await page.goto("https://qamid.tmweb.ru/client/index.php", {
      waitUntil: "networkidle2",
    });
  });

  // HAPPY PATH 1
  test("Happy Path 1: Успешное бронирование свободного места", async () => {
    // Act
    await selectDayAndSession(page, 1);
    await selectSeat(page, 1, 1);
    await page.click(".acceptin-button");

    // Assert
    await page.waitForSelector(".ticket__check-title", { visible: true });
    const title = await page.$eval(
      ".ticket__check-title",
      (el) => el.textContent
    );
    expect(title).toContain("Вы выбрали билеты");
  });

  // HAPPY PATH 2
  test("Happy Path 2: Бронирование другого места в том же сеансе", async () => {
    // Act
    await selectDayAndSession(page, 1);
    await selectSeat(page, 1, 2);
    await page.click(".acceptin-button");

    // Assert
    await page.waitForSelector(".ticket__check-title", { visible: true });
    const title = await page.$eval(
      ".ticket__check-title",
      (el) => el.textContent
    );
    expect(title).toContain("Вы выбрали билеты");
  });

  // SAD PATH
  test("Sad Path: Бронирование без выбора места невозможно", async () => {
  // Act: выбираем день и сеанс (открываем зал), но НЕ выбираем место
  const days = await page.$$(".page-nav__day");
  await days[1].click();
  await page.waitForSelector(".movie__title", { visible: true });

  // Кликаем по доступному сеансу — берём первый не-disabled сеанс
  const sessions = await page.$$(".movie-seances__time:not(.acceptin-button-disabled)");
  if (sessions.length === 0) {
    throw new Error("Нет доступных сеансов для проверки");
  }
  await sessions[0].click();
  await page.waitForSelector(".buying-scheme__chair", { visible: true });

  // Assert: кнопка "Забронировать" неактивна, пока место не выбрано
  const disabled = await page.$eval(".acceptin-button", (btn) => btn.disabled);
  expect(disabled).toBe(true);
    });
});