import { expect, Page } from "@playwright/test";
import { HelperBase } from "./helper-base";

export class DatePickerPage extends HelperBase{ 

    constructor(page: Page) {
           super(page)
    }

      async selectCommonDatepickerDateFromToday (daysFromToday: number) { 
        const calenderInputField = this.page.getByPlaceholder('Form Picker')
        await calenderInputField.click()
        const expectedDate = await this.selectDateInTheCalender(daysFromToday)
        await expect(calenderInputField).toHaveValue( expectedDate)
    }

    private async selectDateInTheCalender (daysFromToday: number) {
        const date = new Date()
        date.setDate(date.getDate() + daysFromToday) // setDate() ändert den Tag des Monats in einem Date-Objekt. setze das datum
        const expectedDay = date.getDate().toString()
        const expectedMonth = date.toLocaleString('En-US', {month: 'short'}) // Diese Zeile erstellt aus einem Date-Objekt den kurzen englischen Monatsnamen, zum Beispiel Nov für November.
        console.log(expectedMonth)
        const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})
        const expectedYear = date.getFullYear()
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`;
        console.log(expectedDate)

        let currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        const expecterMonthAndYear = `${expectedMonthLong} ${expectedYear}`
        while(!currentMonthAndYear?.includes(expecterMonthAndYear)) {
            await this.page.locator('.next-month').click()
            currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        }
        await this.page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, {exact: true}).click()
        return expectedDate

    }


    }