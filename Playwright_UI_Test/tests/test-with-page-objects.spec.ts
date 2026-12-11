import { test, expect} from '@playwright/test';
// import { NavigationPage } from '../page-objects/navigation-page';
// import { FormlayoutsPage } from '../page-objects/form-layouts-page';
// import { DatePickerPage } from '../page-objects/datepicker-page';
import { PageManager } from '../page-objects/page-manager';
import {faker} from '@faker-js/faker'

test.beforeEach(async({page}) => {
    await page.goto("/")
})

test('Navigate to form layouts page', async ({page}) => {
    const pom = new PageManager(page)

    await pom.navigateTo.datePickerPage()
    await pom.navigateTo.formLayoutsPage()
    await pom.navigateTo.toastrPage()
    await pom.navigateTo.tooltipPage()
    await pom.navigateTo.smartTablePage()
})

test.only('Parametrized page object methods', async ({page}) => {
    const pom = new PageManager(page)
    
    const randomFullName = faker.person.fullName({lastName : 'Katter'})
    const ramdomEmail = faker.internet.email({provider: 'test.com', lastName: 'katter'})

    await pom.navigateTo.formLayoutsPage()
    //await pom.formLayoutsPage.submitUsingTheGridForm('test@test.com', 'Passwort1212', 'Option 1')

    await pom.formLayoutsPage.submitUsingTheGridForm(process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!, 'Option 1')
    await page.waitForTimeout(500)
    await page.screenshot({path: 'screenshots/formLayoutsPage.png'})
        // const formLayoutPageBuffer = await page.screenshot({path: 'screenshots/formLayoutsPage.png'})
        // console.log(formLayoutPageBuffer.toString('base64'))

    await pom.formLayoutsPage.inlineForm(randomFullName, ramdomEmail, false)
    await pom.navigateTo.datePickerPage()
    await pom.datePickerPage.selectCommonDatepickerDateFromToday(10)
    
})


