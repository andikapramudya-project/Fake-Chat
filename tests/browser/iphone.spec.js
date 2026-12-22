import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

// Fictional data only.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("fake-chat:help-seen", "1"));
  await page.goto("/");
});

const send = async (page, text) => {
  await page.getByRole("textbox", { name: "Message", exact: true }).fill(text);
  await page.getByRole("button", { name: "Send", exact: true }).click();
};
const choose = async (page, name) => {
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("menuitemradio", { name, exact: true }).click();
  await page.keyboard.press("Escape");
};
const dialog = (page) => page.getByRole("dialog");
const box = (locator) => locator.evaluate((el) => el.getBoundingClientRect().toJSON());

for (const preset of ["iPhone", "iPhone (Liquid Glass)"]) {
  test(`${preset}: status bar, header and composer follow iOS`, async ({ page }) => {
    await page.locator(".sbTime").click();
    await dialog(page).getByLabel("Hour (00–23)").fill("13");
    await dialog(page).getByLabel("Minute (00–59)").fill("52");
    await dialog(page).getByRole("button", { name: "Save clock" }).click();
    await choose(page, preset);
    await expect(page.locator(".sbTime")).toHaveText("13.52");
    await expect(page.locator(".ioBatteryNum")).toHaveText("58");
    await expect(page.locator(".pxBattery, .pcBattery")).toHaveCount(0);

    // "5G" replaces the Wi-Fi fan, right of the bars.
    await page.locator(".sbNetworkBtn").click();
    await dialog(page).getByRole("radio", { name: "5G" }).click();
    await dialog(page).getByRole("button", { name: "Save network" }).click();
    const bars = await box(page.locator(".sbSignal"));
    const badge = await box(page.locator(".sbBadge"));
    expect(badge.left).toBeGreaterThanOrEqual(bars.right);

    await expect(page.getByLabel("Message", { exact: true })).toHaveAttribute("placeholder", "");
    await expect(page.locator(".iosPlus")).toBeVisible();
    await expect(page.locator(".menuBtn")).toHaveClass(/no-export/);

    // Back to Android: nothing of the iPhone look stays behind.
    await choose(page, "Pixel 8 Pro");
    await expect(page.locator(".sbTime")).toHaveText("13:52");
    await expect(page.locator(".iosPlus, .iosTail")).toHaveCount(0);
  });

  test(`${preset}: tail on the last bubble, sent on the right, last message visible`, async ({ page }) => {
    await choose(page, preset);
    for (let i = 0; i < 16; i++) await send(page, `Pesan fiksi ${i + 1}`);
    await expect(page.locator(".iosTail")).toHaveCount(1);
    await expect(page.locator(".message").last().locator(".iosTail")).toHaveCount(1);
    const phone = await box(page.locator(".phone"));
    await expect
      .poll(async () => {
        const last = await box(page.locator(".message").last());
        const bar = await box(page.locator(".chatBar"));
        return last.bottom <= bar.top && last.bottom > bar.top - phone.height * 0.06;
      })
      .toBe(true);
    const last = await box(page.locator(".message").last());
    expect(phone.right - last.right).toBeLessThan(phone.height * 0.03);
  });

  test(`${preset}: long call cards stay inside the bubble and PNG exports`, async ({ page }) => {
    await choose(page, preset);
    await page.getByRole("button", { name: "Add video call" }).click();
    await dialog(page).getByRole("radio", { name: "Incoming" }).click();
    await dialog(page).getByRole("radio", { name: "Missed" }).click();
    await dialog(page).getByRole("button", { name: "Add call" }).click();
    const card = await box(page.locator(".callMsg"));
    const time = await box(page.locator(".callMsg .meta"));
    expect(time.right).toBeLessThan(card.right);

    await page.getByRole("button", { name: "Open menu" }).click();
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("menuitem", { name: "Take screenshot" }).click(),
    ]);
    const png = await readFile(await download.path());
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.length).toBeGreaterThan(20_000);
  });
}
