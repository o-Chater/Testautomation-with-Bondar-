import {test, expect} from '@playwright/test';

test.beforeEach(async({page}) => {
    // set time out for beforeEach(), afterEach()...  
    test.setTimeout(11_0000)
    await page.goto("/")
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()

})

test('Auto waiting', async ({page}) => {
    const dialogWithTheLayForm = page.locator('nb-card', {hasText: 'Open Dialog With Delay'})
    await dialogWithTheLayForm.getByRole('button', {name: 'delay 3 seconds'}).click()

    const dialogContainer = page.locator('nb-dialog-container')
    //await dialogContainer.getByRole('button', {name: 'OK'}).click()

    const dialogHeaderText = await dialogContainer.locator('nb-card-header').textContent()
    // const dialogHeaderText = await dialogContainer.locator('nb-card-header').allTextContents() // here we got error, because allTextContents() does not wait and return an empty arry.
  
    expect(dialogHeaderText).toEqual('Friendly reminder')
})

test('Alternative waiting', async ({page}) => {
    const dialogWithTheLayForm = page.locator('nb-card', {hasText: 'Open Dialog With Delay'})
    await dialogWithTheLayForm.getByRole('button', {name: 'delay 3 seconds'}).click()
    const dialogContainer = page.locator('nb-dialog-container')

    // --wait for element
    // await dialogContainer.waitFor()
    // await page.waitForSelector('nb-dialog-container')

    // --wait for API response
    await page.waitForResponse('**/delay/*')

    // --wait for load state (NOT RECOMMENDED) => it waits for all api downloading
    // await page.waitForLoadState('networkidle')

    // --hardcoded wait (NEVER EVER USE IT, JUST NEVER)
    // await page.waitForTimeout(3500)

    const dialogHeaderText = await dialogContainer.locator('nb-card-header').allTextContents() 
    expect(dialogHeaderText).toContain('Friendly reminder')

    await expect(dialogContainer.locator('nb-card-header')).toHaveText('Friendly reminder', {timeout: 5000})
})

test('Timeouts', async({page}) =>{
    // set Timeout for the test
    test.setTimeout(120000)
    // test.slow() //=> test slows 3 times
    const dialogWithDelayForm = page.locator('nb-card', {hasText: 'Open Dialog With Delay'})
    await dialogWithDelayForm.getByRole('button', {name: '3 seconds' }).click();
    const dialogContainer = page.locator('nb-dialog-container')

    await dialogContainer.getByRole('button', {name: 'OK'}).click({timeout: 4000})
})