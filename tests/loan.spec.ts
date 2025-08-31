import { test, expect } from '@playwright/test';
import {LoanPage} from "./pages/loan-page";

let loanPage: LoanPage;

test.beforeEach('goto small loan', async ({ page }) => {
  loanPage = new LoanPage(page);
  await loanPage.open();
});

test('Loan Flow - Continue button is disabled', async () => {
  await loanPage.clickElement(loanPage.loanCalculatorFieldApply)
  await expect(loanPage.loginPopupContinueButton).toBeDisabled();
});

test('Loan-flow-Success-Flow - Continue button is disabled', async () => {
  await loanPage.clickElement(loanPage.loanCalculatorFieldApply)
  await loanPage.fillElement(loanPage.loginPopupUsernameInput, "test")
  await loanPage.fillElement(loanPage.loginPopupPasswordInput, "test-pass")
  await loanPage.clickElement(loanPage.loginPopupContinueButton)
  await loanPage.clickElement(loanPage.finalPageContinueButton)
  await expect(loanPage.finalPageSuccessOkButton).toBeEnabled();
});

test('Loan Flow - Loan amount incorrect value', async () => {
  await loanPage.fillElement(loanPage.loanCalculatorFieldAmount, '499')
  await expect(loanPage.loanCalculatorFieldError).toBeVisible()

  await loanPage.fillElement(loanPage.loanCalculatorFieldAmount, '5000')
  await expect(loanPage.loanCalculatorFieldError).toBeHidden()

  await loanPage.fillElement(loanPage.loanCalculatorFieldAmount, '10001')
  await expect(loanPage.loanCalculatorFieldError).toBeVisible()
});

test('Loan Flow - Verify scroll action', async () => {
  await loanPage.idImageElementButtonImage2.hover();
  await expect(loanPage.loanCalculatorFieldAmount).toBeVisible();

  await loanPage.clickElement(loanPage.idImageElementButtonImage1)
  await expect(loanPage.loanCalculatorFieldAmount).toBeInViewport();
});

test('Loan Flow - Close button is inactive', async () => {
  await loanPage.clickElement(loanPage.loanCalculatorFieldApply)
  await expect(loanPage.loginPopupCloseButton).toBeHidden();
});

test('Loan Flow - Verify Period option', async ({ page }) => {
  const matchingElements = await page.locator('[data-testid^="ib-small-loan-calculator-button-period-option"]');
  const count :number = await matchingElements.count();
  await expect(count).toBe(7);
});