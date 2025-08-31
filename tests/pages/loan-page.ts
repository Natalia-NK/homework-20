import { Locator, Page } from '@playwright/test'
import {BasePage} from "./base-page";

export class LoanPage extends BasePage{
    readonly page: Page;
    readonly loanCalculatorFieldApply: Locator;
    readonly loginPopupContinueButton: Locator;
    readonly loginPopupUsernameInput: Locator;
    readonly loginPopupPasswordInput: Locator;
    readonly finalPageContinueButton: Locator;
    readonly finalPageSuccessOkButton: Locator;
    readonly loanCalculatorFieldAmount: Locator;
    readonly loanCalculatorFieldError: Locator;
    readonly idImageElementButtonImage1: Locator;
    readonly idImageElementButtonImage2: Locator;
    readonly loginPopupCloseButton: Locator;
    readonly url: string = 'https://loan-app.tallinn-learning.ee/small-loan';

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.loanCalculatorFieldApply = page.getByTestId('id-small-loan-calculator-field-apply');
        this.loginPopupContinueButton = page.getByTestId('login-popup-continue-button');
        this.loginPopupUsernameInput = page.getByTestId('login-popup-username-input');
        this.loginPopupPasswordInput = page.getByTestId('login-popup-password-input');
        this.loginPopupContinueButton = page.getByTestId('login-popup-continue-button');
        this.finalPageContinueButton = page.getByTestId('final-page-continue-button');
        this.finalPageSuccessOkButton = page.getByTestId('final-page-success-ok-button');
        this.loanCalculatorFieldAmount = page.getByTestId('id-small-loan-calculator-field-amount');
        this.loanCalculatorFieldError = page.getByTestId('id-small-loan-calculator-field-error');
        this.idImageElementButtonImage1 = page.getByTestId('id-image-element-button-image-1');
        this.idImageElementButtonImage2 = page.getByTestId('id-image-element-button-image-2');
        this.loginPopupCloseButton = page.getByTestId('login-popup-close-button');

    }
    async open() {
        await this.page.goto(this.url)
    }

}