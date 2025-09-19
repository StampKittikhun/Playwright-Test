import { test, expect } from "@playwright/test";

test("Register Success", async ({ page }) => {
  await page.goto("http://localhost:3000/register/");

  await page.getByRole("textbox", { name: "ชื่อ" }).fill("stamp");
  await page
    .getByRole("textbox", { name: "Email (เช่น example@test.com)" })
    .fill("stamp@test.com");
  await page.getByRole("textbox", { name: "Password (6" }).fill("stamp123");
  await page.getByRole("button", { name: "สมัครสมาชิก" }).click();

});

test('Register Failed by name with Email Password' , async ({ page }) => {
  await page.goto("http://localhost:3000/register/");

  await page.getByRole('textbox', { name: 'ชื่อ' }).fill('123213');
  await page.getByRole('textbox', { name: 'Email (เช่น example@test.com)' }).fill('fkjglof@flof.cok');
  await page.getByRole('textbox', { name: 'Password (6' }).fill('123');
  await page.screenshot({ path:'screenshot-example.png'})
  await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
  await expect(page.locator('form')).toContainText('❌ ชื่อต้องเป็นตัวอักษรเท่านั้น');
  await expect(page.locator('form')).toContainText('❌ อีเมลต้องอยู่ในรูปแบบ xxx@xxx.com');
  await expect(page.locator('form')).toContainText('❌ รหัสผ่านต้องอย่างน้อย 6 ตัว มีทั้งตัวเลขและตัวอักษร และห้ามใส่อักษรพิเศษ');
})
