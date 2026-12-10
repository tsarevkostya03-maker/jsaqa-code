module.exports = {
  clickElement: async function (page, selector) {
    try {
      await page.waitForSelector(selector);
      await page.click(selector);
    } catch (error) {
      throw new Error(`Selector is not clickable: ${selector}`);
    }
  },
  getText: async function (page, selector) {
    try {
      await page.waitForSelector(selector);
      return await page.$eval(selector, (link) => link.textContent);
    } catch (error) {
      throw new Error(`Text is not available for selector: ${selector}`);
    }
  },
  putText: async function (page, selector, text) {
    try {
      const inputField = await page.$(selector);
      await inputField.focus();
      await inputField.type(text);
      await page.keyboard.press("Enter");
    } catch (error) {
      throw new Error(`Not possible to type text for selector: ${selector}`);
    }
  },
  // Custom command: выбор дня и сеанса
  selectDayAndSession: async function (page, dayIndex = 1, sessionIndex = 0) {
  const days = await page.$$(".page-nav__day");
  if (dayIndex >= days.length) throw new Error("Day not available");
  await days[dayIndex].click();

  await page.waitForSelector(".movie-seances__time", { visible: true });

  const sessions = await page.$$(
    ".movie-seances__time:not(.acceptin-button-disabled)"
  );
  if (sessions.length === 0) {
    throw new Error("Нет доступных сеансов на выбранный день");
  }
  if (sessionIndex >= sessions.length) {
    throw new Error(`Сеанс с индексом ${sessionIndex} недоступен`);
  }

  await sessions[sessionIndex].click();
  await page.waitForSelector(".buying-scheme__chair", { visible: true });
  },
  // Custom command: выбор свободного места
  selectSeat: async function (page, row = 1, seat = 1) {
    const rows = await page.$$(".buying-scheme__row");
    const chairs = await rows[row].$$(
      ".buying-scheme__chair:not(.buying-scheme__chair--disabled)"
    );
    if (seat >= chairs.length) throw new Error("Seat not available");
    await chairs[seat].click();
  },
  // Custom command: проверка, что кнопка забронировать неактивна
  isBookingDisabled: async function (page) {
    return await page.$eval(".acceptin-button", (btn) => btn.disabled);
  },
};