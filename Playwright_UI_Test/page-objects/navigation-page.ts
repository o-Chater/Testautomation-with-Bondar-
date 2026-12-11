import { Locator, Page } from "@playwright/test";

export class NavigationPage {

    private readonly page: Page
    readonly forms: Locator
    readonly formLayoutsMenu: Locator
    readonly datePickerMenu: Locator
    readonly modalAndOverlayMenu: Locator
    readonly toastrMenu: Locator
    readonly tooltipMenu: Locator
    readonly tableAndDataMenu: Locator
    readonly smartTableMeniu: Locator

    constructor(page: Page) {
        this.page = page
        this.forms = page.getByText('Forms')
        this.formLayoutsMenu = page.getByText("Form Layouts")
        this.datePickerMenu = page.getByText('Datepicker')
        this.modalAndOverlayMenu = page.getByText('Modal & Overlays')
        this.toastrMenu = page.getByText('Toastr')
        this.tooltipMenu = page.getByText('Tooltip')
        this.tableAndDataMenu = page.getByText('Tables & Data')
        this.smartTableMeniu = page.getByText('Smart Table')
    }

    async formLayoutsPage() {
    // await this.page.getByText("Forms").click()
    await this.selectGroupMenuItem("Forms")
    await this.formLayoutsMenu.click()
    }

    async datePickerPage () {
        // await this.page.getByText('Forms').click()
        await this.selectGroupMenuItem("Forms")
        // await this.page.waitForTimeout(1000)
        await this.page.getByText('Datepicker').click()
    }

    async toastrPage () {
        // await this.page.getByText('Modal & Overlays').click()
        await this.selectGroupMenuItem("Modal & Overlays")
        await this.toastrMenu.click()
    }

    async tooltipPage () {
        // await this.page.getByText('Modal & Overlays').click() 
        await this.selectGroupMenuItem("Modal & Overlays")
        await this.tooltipMenu.click()
    }

    async smartTablePage () {
        // await this.page.getByText('Tables & Data').click()
        await this.selectGroupMenuItem('Tables & Data')
        await this.smartTableMeniu.click()
    }

    private async selectGroupMenuItem (groupMenuTitel: string) {
        const groupMenuItem = this.page.getByTitle(groupMenuTitel)
        const expandedState = await groupMenuItem.getAttribute('aria-expanded')

        if(expandedState == "false") {
            await groupMenuItem.click()
            
        }

    }

}
