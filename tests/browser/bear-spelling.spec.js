import { test, expect } from "@playwright/test";

test("open spelling from the lobby and English page, then master a paper mistake", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /小熊点灯船/ }).click();
  await expect(page.locator("h1")).toHaveText("小熊点灯船");
  await page.getByRole("link", { name: "返回英语小世界" }).click();
  await page.getByRole("link", { name: /开始默写/ }).click();
  await page.getByRole("button", { name: /纸上错题/ }).click();
  await page.getByLabel("错题号").fill("001");
  await page.getByRole("button", { name: "加入并开始" }).click();
  await expect(page.locator(".question")).toContainText("下雪");
  const submit = async (word) => {
    await page.getByLabel("英文答案").fill(word);
    await page.getByRole("button", { name: /提交/ }).click();
  };
  const stars = async () => {
    await expect(page.locator(".stars")).toBeVisible();
    const count = await page.locator(".stars span:not(.shell)").count();
    await page
      .getByRole("button", { name: String(count), exact: true })
      .click();
  };
  await submit("sno");
  await expect(page.locator(".answer mark")).toHaveText("w");
  for (const letter of "snow") {
    await page.getByRole("button", { name: letter, exact: true }).click();
  }
  await page.locator("#continue").click();
  await stars();
  await submit("snow");
  await page.reload();
  await page.getByRole("button", { name: /继续航行/ }).click();
  await stars();
  await expect(page.locator(".note")).toContainText("1 / 2");
  await submit("snow");
  await expect(page.getByRole("heading", { name: "灯塔亮啦！" })).toBeVisible();
  await page.locator("#back").click();
  await expect(page.getByText("0 项待练", { exact: true })).toBeVisible();
});
