import { test, expect } from '@playwright/test';

test('Loan Flow - Continue button is disabled', async ({ page }) => {
  await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
  await page.getByTestId('id-small-loan-calculator-field-apply').click();
  await expect(page.getByTestId('login-popup-continue-button')).toBeDisabled();
});

test('Loan-flow-Success-Flow - Continue button is disabled', async ({ page }) => {
  await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
  await page.getByTestId('id-small-loan-calculator-field-apply').click();
  await page.getByTestId('login-popup-username-input').fill('test');
  await page.getByTestId('login-popup-password-input').fill('test-pass');
  await page.getByTestId('login-popup-continue-button').click();
  await page.getByTestId('final-page-continue-button').click();
  await expect(page.getByTestId('final-page-success-ok-button')).toBeEnabled();
});

test('Loan Flow - Loan amount incorrect value', async ({ page }) => {
  await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
  await page.getByTestId('id-small-loan-calculator-field-amount').fill('499');
  await expect(page.getByTestId('id-small-loan-calculator-field-error')).toBeVisible();

  await page.getByTestId('id-small-loan-calculator-field-amount').fill('5000');
  await expect(page.getByTestId('id-small-loan-calculator-field-error')).toBeHidden();

  await page.getByTestId('id-small-loan-calculator-field-amount').fill('10001');
  await expect(page.getByTestId('id-small-loan-calculator-field-error')).toBeVisible();
});

test('Loan Flow - Verify scroll action', async ({ page }) => {
  await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
  await page.getByTestId('id-image-element-button-image-2').hover();
  await expect(page.getByTestId('id-small-loan-calculator-field-amount')).toBeVisible();

  await page.getByTestId('id-image-element-button-image-1').click();
  await expect(page.getByTestId('id-small-loan-calculator-field-amount')).toBeInViewport();
});

test('Loan Flow - Close button is active', async ({ page }) => {
  await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
  await page.getByTestId('id-small-loan-calculator-field-apply').click();
  await  page.getByTestId('login-popup-close-button').click();
  await expect(page.getByTestId('id-small-loan-calculator-field-amount')).toBeInViewport();
});

test('Loan Flow - Verify Period option', async ({ page }) => {
  await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
  const matchingElements = await page.locator('[data-testid^="ib-small-loan-calculator-button-period-option"]');
  const count :number = await matchingElements.count();
  await expect(count).toBe(7);
});