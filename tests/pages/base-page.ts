import {expect, Locator, Page, test} from '@playwright/test'

export abstract class BasePage{
    readonly page:Page
    readonly TIMEOUT_VISIBILITY: number =5000

    protected constructor(page:Page) {
        this.page = page
    }

    async checkElementVisibility(element: Locator): Promise<void> {
        await test.step(`Verifying element visibility: ${element}`, async () => {
            await expect(element).toBeVisible({timeout: this.TIMEOUT_VISIBILITY})
        })
    }

    async clickElement(element: Locator) {
        await test.step('Clicking element: $(element)', async () => {
            await element.click()
        })
    }

    async fillElement(element: Locator, text: string) {
        await test.step(`Filling element: $(element)`, async () => {
            await element.fill(text)
        })
    }
}