import { test, expect } from "@playwright/test";

// Fictional data only.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("fake-chat:help-seen", "1"));
  await page.goto("/");
});

const box = (page) => page.getByRole("textbox", { name: "Message", exact: true });
const send = async (page, text) => {
  await box(page).fill(text);
  await page.getByRole("button", { name: "Send", exact: true }).click();
};
const dialog = (page) => page.getByRole("dialog");
const hold = (locator) => locator.click({ button: "right" });
const recordVoice = async (page) => {
  await page.getByRole("button", { name: "Record voice message" }).click();
  await dialog(page).getByLabel(/Recording scene/).fill("1");
  await dialog(page).getByRole("button", { name: /Start/ }).click();
  await page.getByRole("button", { name: "Send voice message" }).click();
  await expect(page.locator(".voiceMsg")).toHaveCount(1);
};

test("delete for everyone leaves a placeholder that differs per side and can be restored", async ({ page }) => {
  await send(page, "Pesan fiksi saya");
  await page.locator(".senderToggle").click();
  await send(page, "Pesan fiksi mereka");

  await hold(page.locator(".message").nth(0));
  await dialog(page).getByRole("button", { name: "Delete for everyone" }).click();
  await hold(page.locator(".message").nth(1));
  await dialog(page).getByRole("button", { name: "Delete for everyone" }).click();

  const deleted = page.locator("[data-deleted=true]");
  await expect(deleted).toHaveCount(2);
  await expect(deleted.nth(0)).toContainText("Anda menghapus pesan ini");
  await expect(deleted.nth(0)).toHaveClass(/mr/);
  await expect(deleted.nth(1)).toContainText("Pesan ini dihapus");
  await expect(deleted.nth(1)).toHaveClass(/ml/);
  await expect(deleted.nth(0).locator(".ticks")).toHaveCount(0);

  await hold(deleted.nth(1));
  await expect(dialog(page).getByRole("heading")).toHaveText("Deleted message");
  await dialog(page).getByRole("button", { name: "Restore message" }).click();
  await expect(page.locator(".message").nth(1)).toContainText("Pesan fiksi mereka");
});

test("hold menu deletes messages, calls and date dividers", async ({ page }) => {
  await send(page, "Satu");
  await send(page, "Dua");
  await page.getByRole("button", { name: "Add video call" }).click();
  await dialog(page).getByRole("button", { name: "Add call" }).click();

  await hold(page.locator(".message", { hasText: "Satu" }));
  await dialog(page).getByRole("button", { name: "Delete", exact: true }).click();
  await expect(page.locator(".message", { hasText: "Satu" })).toHaveCount(0);

  await hold(page.locator(".callMsg"));
  await expect(dialog(page).getByRole("button", { name: "Delete for everyone" })).toHaveCount(0);
  await dialog(page).getByRole("button", { name: "Delete call" }).click();
  await expect(page.locator(".callMsg")).toHaveCount(0);

  // The top date divider can be removed too (hold or right-click it).
  await hold(page.locator(".dayChip"));
  await dialog(page).getByRole("button", { name: "Delete divider" }).click();
  await expect(page.locator(".dayChip")).toHaveCount(0);
  // ... and added back above the first message.
  await hold(page.locator(".message").first());
  await dialog(page).getByRole("button", { name: "Add date above" }).click();
  await dialog(page).getByRole("button", { name: "Add divider" }).click();
  await expect(page.locator(".dayChip")).toHaveCount(1);
});

test("video call cards say Telepon video with the cut-out camera glyph", async ({ page }) => {
  await page.getByRole("button", { name: "Add video call" }).click();
  await dialog(page).getByRole("radio", { name: "Incoming", exact: true }).click();
  await dialog(page).getByRole("radio", { name: "Missed", exact: true }).click();
  await dialog(page).getByRole("button", { name: "Add call" }).click();
  const card = page.locator(".callMsg");
  await expect(card).toContainText("Telepon video tak terjawab");
  await expect(card.locator("svg[data-glyph=video]")).toHaveCount(1);
});

test("voice transcript, forwarded mic badge and not-downloaded voice note", async ({ page }) => {
  await recordVoice(page);
  const voice = page.locator(".voiceMsg");
  await expect(voice.locator(".voiceDuration")).toHaveText("0.13");
  await expect(voice.locator(".voiceAvatar")).toHaveCount(1);

  await hold(voice);
  await dialog(page).getByLabel(/Transcript/).fill("Oke, sampai jumpa nanti");
  await dialog(page).getByLabel("Forwarded (Diteruskan)").check();
  await dialog(page).getByRole("button", { name: "Save" }).click();
  await expect(voice.locator(".voiceTranscript")).toContainText('"Oke, sampai jumpa nanti"');
  await expect(voice.locator(".voiceTranscript .meta")).toHaveCount(1);
  await expect(voice.locator(".voiceFwdBadge")).toBeVisible();
  await expect(voice.locator(".voiceAvatar")).toHaveCount(0);

  await hold(voice);
  await dialog(page).getByLabel(/Transcript/).fill("");
  await dialog(page).getByLabel("Not downloaded yet").check();
  await dialog(page).getByRole("button", { name: "Save" }).click();
  await expect(voice).toHaveAttribute("data-downloaded", "false");
  await expect(voice.locator(".voiceDownload")).toBeVisible();
  await expect(voice.getByRole("button", { name: /Play voice/ })).toHaveCount(0);
  await expect(voice.locator(".voiceTranscript")).toHaveCount(0);
});

test("photos fill the bubble edge to edge and can be shown as not downloaded", async ({ page }) => {
  await page.locator(".chatScreen input[type=file]").setInputFiles("docs/chat.png");
  const photo = page.locator(".imageMsg");
  await expect(photo).toHaveCount(1);
  await page.waitForTimeout(500); // let the bubble's pop-in animation finish
  const outer = await photo.boundingBox();
  const inner = await photo.locator(".photo").boundingBox();
  expect(Math.abs(outer.x - inner.x)).toBeLessThan(1);
  expect(Math.abs(outer.width - inner.width)).toBeLessThan(1);

  await hold(photo);
  await dialog(page).getByLabel("Not downloaded yet").check();
  await dialog(page).getByLabel("Download size").fill("308 kB");
  await dialog(page).getByRole("button", { name: "Save" }).click();
  await expect(photo).toHaveAttribute("data-downloaded", "false");
  await expect(photo.locator(".downloadPill")).toHaveText("308 kB");

  await hold(photo);
  await dialog(page).getByLabel("Not downloaded yet").uncheck();
  await dialog(page).getByRole("button", { name: "Save" }).click();
  await expect(photo.locator(".downloadPill")).toHaveCount(0);
});

test("Pixel LTE badge and low-battery number sit centered", async ({ page }) => {
  await page.locator(".sbNetworkBtn").click();
  await dialog(page).getByRole("radio", { name: "LTE", exact: true }).click();
  await dialog(page).getByRole("button", { name: "Save network" }).click();
  await page.locator(".sbBatteryBtn").click();
  await dialog(page).getByLabel("Battery (0–100)").fill("8");
  await dialog(page).getByRole("button", { name: "Save battery" }).click();

  const badge = await page.locator(".sbBadge").boundingBox();
  const signal = await page.locator(".sbSignal").boundingBox();
  // Letters and bars share their center line.
  expect(Math.abs(badge.y + badge.height / 2 - (signal.y + signal.height / 2))).toBeLessThan(1.5);

  const body = await page.locator(".pxBattery").boundingBox();
  const num = await page.locator(".pxBatteryNum").boundingBox();
  expect(Math.abs(body.y + body.height / 2 - (num.y + num.height / 2))).toBeLessThan(1);
});
