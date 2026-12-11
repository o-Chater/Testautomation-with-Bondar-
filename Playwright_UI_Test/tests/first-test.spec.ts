import { test, expect} from '@playwright/test';

test.beforeEach(async({page}) => {
    await page.goto("/")
    await page.getByText("Forms").click()
    await page.getByText("Form Layouts").click()
})

test.skip('Locator Syntax Roles', async ({page}) => {
    // Find by Tag
    page.locator('input')
 
    // find element by ID
    page.locator("#inputEmail1")

    //Find by partial Class value
    page.locator(".input-full-width")

    // Find by any attribute
    page.locator('[placeholder="Email"]')

    // Find by full class value
    page.locator('.input-full-width size-medium status-basic shape-rectangle nb-transition')

    //find by seveeral selectors
    page.locator('[placeholder="Email"][fullwidth].shape-rectangle')
    
    // Find by Xpath(not recommended)
    page.locator('//*[@id="inputEmail1"]')

    // Find by text
    page.locator(":text('Using')")

    // Find by text with exact match
    page.locator(":text-is('Using the Grid')")
})

test('User-Visible locators', async ({page}) => {
    await page.getByRole('button', {name: 'Sign in'}).first().click()
    await page.getByRole('textbox', {name: 'Email'}).first().fill('test@example.com')

    await page.getByLabel('Email').first().fill("test@example.com")

    await page.getByPlaceholder('Jane Doe').fill('Omar Chater')

    await page.getByText('Submit').first().click()

    await page.getByTestId('inputEmail1').fill("test@example.com")
        //chaining attributes without using Space between the attributes
    await page.locator('input[placeholder="Email"].status-basic').first().fill('test@example.com')

    await page.getByTitle("IoT Dashboard").click()

})

// Locator Tabelle = https://bondaracademy.com/blog/how-to-use-getbyrole-in-playwright

test('Locating child elements', async ({page}) => {
    await page.locator('nb-card').locator('nb-card-body').locator(":text-is('Option 1')").click()
    // chaining locators (Tags) using SPACE between the elements
    await page.locator('nb-card nb-card-body :text-is("Option 2")').click()

    await page.locator('nb-card').getByRole('button', {name: 'Sign in'}).first().click()
        // avoid using nth() when possible.
    await page.locator('nb-card').nth(3).getByRole('button').click()
})


test('Locator parent elemnts', async ({page}) => {
    // Find the parent element of a specific child element
  await page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('button').click()
  await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('button').click()
    // Find the parent element of a specific child element using filter()
  await page.locator('nb-card').filter({hasText: 'Using the Grid'}).getByRole('button').click()
    // Find the parent element of a specific child element using filter() several times
  await page.locator('nb-card')
  .filter({has: page.locator('nb-checkbox')})
  .filter({hasText: 'Sign in'})
  .getByLabel('Email')
  .fill('test@exampleIDRIS.com')

    // Find the parent element of a specific child element using Bach XPath
  await page.getByText('Using the Grid').locator('..').getByRole('button').click()
})

test('Reusing locators', async ({page}) => {
    const basicForm = page.locator('nb-card', {hasText: 'Basic form'})
    const emailInput = basicForm.getByPlaceholder('Email')

     await emailInput.fill('test2@example.com')
     await basicForm.getByPlaceholder('Password').fill('Passwort1234')
     await basicForm.locator('nb-checkbox').click()
     await basicForm.getByRole('button', {name: 'Submit'}).click()
})


test('Test Basic form', async ({page}) => {
    await page.locator('nb-card', {hasText: 'Basic form'}).getByPlaceholder('Email').fill('test2@example.com')
    await page.locator('nb-card', {has: page.locator('#exampleInputPassword1')}).getByPlaceholder('Password').fill('Passwort1234')
    //Das Problem ist, dass die sichtbare Checkbox-Oberfläche (<span class="custom-checkbox">) die Klicks abfängt, während das echte <input type="checkbox"> visuell versteckt ist (visually-hidden). Deshalb kann check() den Klick nicht direkt auf das Input ausführen.
    await page.locator('nb-card', {hasText: 'Basic form'}).getByRole('checkbox', {name: 'Check me out'}).check({ force: true })
    // await page.locator('nb-card').locator('nb-card-body').locator(':text-is("Check me out")').click() // or use this.
    await page.locator('nb-card', {hasText: 'Basic form'}).getByRole('button', {name: 'Submit'}).click()
})

test('Extracting values', async ({page}) => {
    const basicFormSection = page.locator('nb-card', {hasText: 'Basic form'})
    const submitButtonText = await basicFormSection.getByRole("button", {name: 'Submit'}).textContent()

    //console.log(submitButtonText)
    // Extracting text
    expect(submitButtonText).toEqual('Submit')

    // Extraction multiple text value
    // const allRadioButtonValues = await page.locator('nb-radio-group').allTextContents()
    // console.log(allRadioButtonValues)

    const allRadioButtonValues2 = await page.locator('nb-radio').allTextContents()
    console.log(allRadioButtonValues2)
    expect(allRadioButtonValues2).toContain('Option 1')

    // Extract input field value
    const emailFeld = basicFormSection.getByRole('textbox', {name: 'Email'})
    await emailFeld.fill('test3@example.com')
    const emailFieldValue = await emailFeld.inputValue()
    console.log(emailFieldValue)

    // extract attribute value
    const emailPlaceHolder = await emailFeld.getAttribute('id')
    console.log(emailPlaceHolder)
})

test('Assertions', async ({page}) => {
    const basicFormSectionButton = page.locator('nb-card', {hasText: 'Basic form'}).getByRole("button", {name: 'Submit'})
    // Generic assertion
    // do not use expect() with await.
    const value = 5
    expect(value).toEqual(5)

    const submitButtonText = await basicFormSectionButton.textContent()
    expect(submitButtonText).toEqual('Submit')

    // Locator assertion
    await expect(basicFormSectionButton).toHaveText('Submit')

    //soft assertion
    // use soft assertion when you want to continue the test even if the assertion fails. It will log the failure but not stop the test execution.
    await expect.soft(basicFormSectionButton).toHaveText('Submitxxxx')
    await basicFormSectionButton.click()

})

test('Generate test', async ({page}) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('test@test.com')
    await page.locator('#exampleInputPassword1').fill('Password');
    
    await page.getByRole('checkbox', { name: 'Check me out' }).click();
    await page.locator('nb-card').filter({ hasText: 'Basic formEmail' }).getByRole('button').click();

})



