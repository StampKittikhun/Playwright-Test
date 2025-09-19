import { test, expect } from "@playwright/test";

test("Login Success ", async ({ page }) => {
  await page.goto("http://localhost:3000/login/");

  await page.getByRole('textbox', { name: 'Email (เช่น example@test.com)' }).fill('stamp@test.com');
  await page.getByRole('textbox', { name: 'Password (6' }).fill('stamp123');
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
  await expect(page.locator('form')).toContainText('✅ เข้าสู่ระบบสำเร็จ! ยินดีต้อนรับ stamp');
});


//-----------------------------------------------------------------------//


test('Login Failed by name with Email Password' , async ({ page }) => {
  await page.goto("http://localhost:3000/login/");
  
  await page.getByRole('textbox', { name: 'Email (เช่น example@test.com)' }).click();
  await page.getByRole('textbox', { name: 'Email (เช่น example@test.com)' }).fill('stamp@test.cow');
  await page.getByRole('textbox', { name: 'Password (6' }).click();
  await page.getByRole('textbox', { name: 'Password (6' }).fill('st');
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
  await page.screenshot({ path:'screenshot-LoginFail.png'})
  await expect(page.locator('form')).toContainText('❌ อีเมลต้องอยู่ในรูปแบบ xxx@xxx.com');
  await expect(page.locator('form')).toContainText('❌ รหัสผ่านต้องอย่างน้อย 6 ตัว มีทั้งตัวเลขและตัวอักษร และห้ามใส่อักษรพิเศษ');
});