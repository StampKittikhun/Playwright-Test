import { test, expect } from "@playwright/test";

test("home Landing Success ", async ({ page }) => {
  await page.goto("http://localhost:3000/home/");

  await expect(page.locator('h2')).toContainText('📖 เมนูอาหาร');
  await expect(page.getByRole('main')).toContainText('🛒 ยังไม่มีสินค้าในตะกร้า');
  await expect(page.getByRole('main')).toContainText('ข้าวผัดกุ้ง');
  await expect(page.getByRole('main')).toContainText('80 บาท');
  await page.locator('div').filter({ hasText: /^ข้าวผัดกุ้ง80 บาทเพิ่มใส่ตะกร้า$/ }).getByRole('button').click();
  await expect(page.getByRole('main')).toContainText('ต้มยำกุ้ง');
  await expect(page.getByRole('main')).toContainText('120 บาท');
  await page.locator('div').filter({ hasText: /^ต้มยำกุ้ง120 บาทเพิ่มใส่ตะกร้า$/ }).getByRole('button').click();
  await expect(page.getByRole('main')).toContainText('ผัดไทย');
  await expect(page.getByRole('main')).toContainText('90 บาท');
  await page.locator('div').filter({ hasText: /^ผัดไทย90 บาทเพิ่มใส่ตะกร้า$/ }).getByRole('button').click();
  await expect(page.getByRole('main')).toContainText('แกงเขียวหวานไก่');
  await expect(page.getByRole('main')).toContainText('100 บาท');
  await page.locator('div').filter({ hasText: /^แกงเขียวหวานไก่100 บาทเพิ่มใส่ตะกร้า$/ }).getByRole('button').click();
  await expect(page.getByRole('main')).toContainText('ข้าวผัดกุ้ง x 1');
  await page.getByRole('button', { name: '+' }).first().click();
  await page.getByRole('button', { name: '-' }).first().click();
  await expect(page.getByRole('main')).toContainText('ต้มยำกุ้ง x 1');
  await page.getByRole('button', { name: '+' }).nth(1).click();
  await page.getByRole('button', { name: '-' }).nth(1).click();
  await expect(page.getByRole('main')).toContainText('ผัดไทย x 1');
  await page.getByRole('button', { name: '+' }).nth(2).click();
  await page.getByRole('button', { name: '-' }).nth(2).click();
  await expect(page.getByRole('main')).toContainText('แกงเขียวหวานไก่ x 1');
  await page.getByRole('button', { name: '+' }).nth(3).click();
  await page.getByRole('button', { name: '-' }).nth(3).click();
  await page.getByText('💳 ชำระเงินด้วย PromptPayยอดที่ต้องชำระ: 390 บาทสแกน QR').click();
  await expect(page.getByRole('main')).toContainText('💳 ชำระเงินด้วย PromptPay');
  await page.getByText('ยอดที่ต้องชำระ: 390 บาท').click();
  await expect(page.getByRole('main')).toContainText('ยอดที่ต้องชำระ: 390 บาท');
});


test("Logout Success ", async ({ page }) => {
  await page.goto("http://localhost:3000/home/");
  await page.getByRole('button', { name: 'ออกจากระบบ' }).click();
  await expect(page.locator('#root')).toContainText('ยืนยันการออกจากระบบ');
  await expect(page.locator('#root')).toContainText('คุณแน่ใจหรือไม่ว่าต้องการออกจากระบบ?');
  await page.getByRole('button', { name: 'ยกเลิก' }).click();
  await page.getByRole('button', { name: 'ออกจากระบบ' }).click();
  await page.getByRole('button', { name: 'ตกลง' }).click();
});

