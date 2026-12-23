import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { randomUUID } from "node:crypto";

const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome" });
try {
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    page.setDefaultTimeout(10000);
    const title = "Browser check " + randomUUID();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("http://127.0.0.1:5173/");
    await page.getByRole("link", { name: "Create Todo" }).click();
    await page.getByLabel("Description:").fill(title);
    await page.getByLabel("Responsible:").fill("Test");
    await page.locator("#priorityHigh").check();
    const created = page.waitForResponse(r => r.url().endsWith("/todos/add"));
    await page.getByRole("button", { name: "Create Todo" }).click();
    assert.equal((await created).status(), 200);
    await page.getByRole("link", { name: "Todos", exact: true }).click();
    const row = page.getByRole("row").filter({ hasText: title });
    await row.getByRole("link", { name: "Edit" }).click();
    await page.getByLabel("Completed").waitFor();
    await page.reload();
    await page.getByLabel("Completed").check();
    await page.getByRole("button", { name: "Update Todo" }).click();
    await row.locator("td.completed").first().waitFor();
    await page.reload();
    await row.locator("td.completed").first().waitFor();
    assert.deepEqual(errors, []);
    console.log("Browser create, edit, reload and persistence passed at width", width);
    await page.close();
  }
} finally {
  await browser.close();
}
