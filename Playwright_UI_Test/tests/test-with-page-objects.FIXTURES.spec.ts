import { test }from '../fixtures'
import { faker } from '@faker-js/faker'


test('Navigate to form layouts page', async ({pom}) => {
    
    await pom.navigateTo.datePickerPage()
    await pom.navigateTo.formLayoutsPage()
    await pom.navigateTo.toastrPage()
    await pom.navigateTo.tooltipPage()
    await pom.navigateTo.smartTablePage()
})

test.only('Parametrized page object methods', async ({pom, page}) => {
    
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


