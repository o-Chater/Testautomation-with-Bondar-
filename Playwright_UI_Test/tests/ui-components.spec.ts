import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
});
     //test.describe() gruppiert mehrere zusammengehörige Tests unter einem gemeinsamen Namen. Es ist wie ein Ordner für Tests: 
     // Es führt selbst keinen Test aus, sondern organisiert Tests, Hooks und Einstellungen.
test.describe.only("Form layout page", () => {
    test.describe.configure({retries: 2}) // configure() ist eine Methode, die es dir ermöglicht, die Konfiguration für eine bestimmte Testgruppe anzupassen.

    test.beforeEach(async ({ page }) => {
        await page.getByText("Forms").click()
        await page.getByText("Form Layouts").click()
    });
    
    test('Input Field', async ({page}, testInfo) => {
        if(testInfo.retry) {
            console.log(`Retrying test: ${testInfo.title}, attempt: ${testInfo.retry}`)
            // z.B: cleane test data befoe retrying the test
        }
    const usingTheGridEmailInput = page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('textbox', {name: 'Email'})
    await usingTheGridEmailInput.fill('test@test1111.com')
    await usingTheGridEmailInput.clear()
    await usingTheGridEmailInput.pressSequentially('test@test2222.com', {delay:250})

    // inputValue() ist eine Methode in Playwright, mit der du den Text auslesen kannst, der gerade in einem Eingabefeld steht.
    const inputValue =await usingTheGridEmailInput.inputValue()
    console.log(inputValue)
        // extract the value
    await expect(usingTheGridEmailInput).toHaveValue('test@test2222.com1')
        // extract the partial value
    await expect(usingTheGridEmailInput).toHaveValue(/2222/)


    })

    test('Radio button', async ({page}) => {
        const usingTheGridForm = page.locator('nb-card', {hasText: 'Using the Grid'})

        await usingTheGridForm.getByLabel('Option 1').check({force: true})
        await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).check({force: true}) // you can use also klick()
            // istChecked() gives just back true or false
        const radioStatus = await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).isChecked() 
        expect(radioStatus).toBeTruthy()
            // for assertion use toBeChecked()
        await expect(usingTheGridForm.getByRole('radio', {name: 'Option 2'})).toBeChecked()
        await expect(usingTheGridForm.getByRole('radio', {name: 'Option 1'})).not.toBeChecked()
    })

})

    test('Check box', async ({page}) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Toastr').click()
            // Check Box = you can also use click(), but it does not care, if check box checked or not.
        await page.getByRole('checkbox', {name: 'Hide on click'}).uncheck({force: true}) 
        await expect(page.getByRole('checkbox', {name: 'Hide on click'})).not.toBeChecked()

        const allBoxes = page.getByRole('checkbox')
        // locator.all() gibt dir alle Elemente, die zu einem Locator passen, als Liste zurück. Damit kannst du jedes Element einzeln durchgehen.
    
        for( const box of await allBoxes.all() ) {
            await box.check({force : true})
            await expect(box).toBeChecked()
        }

        for (let i = 0; i < await allBoxes.count(); i++) {
            const box = allBoxes.nth(i)
            await box.check({force : true})
            await expect(box).toBeChecked()
        }

    })

    test('List and dropdowns', async ({page}) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Toastr').click()

            // Standard dropdown with <select> tagname
        await page.getByRole('combobox').selectOption('warning')
        //await page.locator('.form-group', {hasText: 'Toast type:'}).getByRole('combobox').selectOption('warning') // more specific
        // await page.locator('.ng-untouched.ng-pristine.ng-valid').nth(4).click()
        expect(page.getByRole('combobox')).toHaveValue('warning')

            // custom dropdown
        await page.locator('.form-group', {hasText: 'Position:'}).locator('nb-select').click()
        // Option 1
        //await page.getByRole('list').getByText('bottom-right').click()
        // Option 2
        await page.locator('nb-option', {hasText: 'bottom-left'}).click()
        await expect(page.locator('.form-group', {hasText: 'Position:'}).locator('nb-select')).toHaveText('bottom-left')
        // getByRole('list') findet die ganze Liste — zum Beispiel <ul> oder <ol>.
        // getByRole('listitem') findet ein einzelnes Listenelement — zum Beispiel <li>

            // looping through the list
        const positionDropDownField = page.locator('.form-group', {hasText: 'Position:'}).locator('nb-select')
        await positionDropDownField.click()
        const allListValues = await page.locator('nb-option').allTextContents()
        // console.log(allListValues)
        for(const listValue of allListValues) {
            await page.locator('nb-option', {hasText: listValue}).click()
            await expect(positionDropDownField).toHaveText(listValue)
            await positionDropDownField.click()
        }

        // const positionDropDownField2 = page.locator('.form-group', {hasText: 'Position:'}).locator('nb-select')
        // await positionDropDownField.click()
        // const allListValues2 = await page.locator('nb-option').all()
        // console.log(allListValues2)

        // for (let i = 0; i < allListValues2.length; i++) {
        //     const box2 = allListValues2[i]
        //     await box2.check({force : true})
        //     await expect(box2).toBeChecked()
        // }
    })    

    test('Tooltips', async ({page}) => {
            
        await page.getByText('Modal & Overlays').click() 
        await page.getByText('Tooltip').click()
        await page.getByRole('button', {name: 'Top'}).hover()
            // to freeze the DOM, open the developerTool and go to source code, hover over 
            // element und then fn + f8 push then go bach to Element.
        await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')

        })

    test('Dialog Box event listner', async({page}) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()

        page.on('dialog', dialog => {
            expect(dialog.message()).toEqual('Are you sure you want to delete?')
            dialog.accept()
        })

        await page.locator('tr', {hasText: 'mdo@gmail.com'}).locator('.nb-trash').click()
        await expect(page.locator('tr', {hasText: 'mdo@gmail.com'})).not.toBeVisible()
        //Ein Event Listener ist wie ein Aufpasser: Er wartet darauf, dass etwas Bestimmtes passiert, 
        // und führt dann deinen Code aus. Dialog ist nicht in HTML Struktur deshalb Event Listener passt hier. 
    })

    test('Web tables', async ({page}) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()

        // 1 - how to select row by any visible text
        const tableRowByEmail = page.getByRole('row', {name: 'twitter@outlook.com'})
        await tableRowByEmail.locator('.nb-edit').click()
        await tableRowByEmail.getByPlaceholder('Age').fill('35')
        // const ageInputValue = await tableRowByEmail.getByPlaceholder('Age').inputValue()
        // console.log(ageInputValue)
        await tableRowByEmail.locator('.nb-checkmark').click()
        // await page.locator('.nb-checkmark').click()
        expect(tableRowByEmail.locator('td').last()).toHaveText('35')

        // 2 - get row by specific column value
        const tableRowById = page.getByRole('row').filter({has: page.getByRole('cell').nth(1).getByText('10')})
        await tableRowById.locator('.nb-edit').click()
        await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.com')
        await page.locator('tbody').locator('.nb-checkmark').click()
        await expect(tableRowById.locator('td').nth(5)).toHaveText('test@test.com')

        // 3 - loop through table row
        const ages =['20', '30', '40', '200']
        for(let age of ages) {
        await page.getByPlaceholder("Age").fill(age)

            if(age == '200'){
                //await expect(page.locator('tbody')).toHaveText('No data found') // toContainText() also correct
                await expect(page.getByText('No data found')).toBeVisible();
            } else {
                await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)
                const allTableRows = await page.locator('tbody tr').all()
                // console.log(allTableRows)
                for(let row of allTableRows) {
                    await expect(row.locator('td').last()).toHaveText(age)
                    console.log(age)
                }
            }
        }

    })

    test('Datepicker', async ({page}) =>{
        await page.getByText('Forms').click()
        await page.getByText('Datepicker').click()

        const calenderInputField = page.getByPlaceholder('Form Picker')
        await calenderInputField.click()

        const date = new Date()
        date.setDate(date.getDate() + 365) // setDate() ändert den Tag des Monats in einem Date-Objekt. setze das datum
        const expectedDay = date.getDate().toString()
        const expectedMonth = date.toLocaleString('En-US', {month: 'short'}) // Diese Zeile erstellt aus einem Date-Objekt den kurzen englischen Monatsnamen, zum Beispiel Nov für November.
        console.log(expectedMonth)
        const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})
        const expectedYear = date.getFullYear()
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`;
        console.log(expectedDate)

        let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        const expecterMonthAndYear = `${expectedMonthLong} ${expectedYear}`
        while(!currentMonthAndYear?.includes(expecterMonthAndYear)) {
            await page.locator('.next-month').click()
            currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        }

        await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, {exact: true}).click()
        await expect(calenderInputField).toHaveValue(expectedDate)
        // Die getDate()-Methode von Date-Instanzen gibt den Tag des Monats für dieses Datum gemäß der lokalen Zeit zurück.
        
    })

    test('Sliders', async ({page}) => {
            // 1 - setting the attribute value
        const tempGaug = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
        // evaluate(): Execute JavaScript code in the page, taking the matching element as an argument.
        // evaluate(): führt eigenen JavaScript-Code direkt im Browser aus, also innerhalb der Webseite.
        // await tempGaug.evaluate( element => {
        //     element.setAttribute('cx', '265.48')
        //     element.setAttribute('cy', '265.48')
        // })
        // await tempGaug.click()

            // 2 - mouse movement
        const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
        await tempBox.scrollIntoViewIfNeeded()

        const box = await tempBox.boundingBox()
        const x = box?.x + box?.width / 2
        const y = box?.y + box?.height / 2

        await page.mouse.move(x, y)
        await page.mouse.down()
        await page.mouse.move(x+100, y)
        await page.mouse.move(x+100, y+100)
        await page.mouse.up()
        await expect(tempBox).toContainText('30')
        // The Element.scrollIntoViewIfNeeded() method scrolls the current element into the visible area of the 
        // browser window if it's not already within the visible area of the browser window. If the element is 
        // already within the visible area of the browser window, then no scrolling takes place. This method 
        // is a proprietary variation of the standard Element.scrollIntoView() method.
    })

    test('iFrame', async ({page}) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Dialog').click()

       const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]')

       await frameLocator.getByRole('button', {name: 'Open Dialog with esc close'}).click()
       await expect(page.locator('nb-dialog-container')).toContainText('This is a title passed to the dialog component')
    // iframe steht für inline frame. Das ist eine Webseite innerhalb einer anderen Webseite.
    })

    test('drag and drop', async ({page}) => {
        await page.getByText('Extra Components').click()
        await page.getByText('Drag & Drop').click()
            // Option 1 : sometimes is does not work correctly somehow
        await page.getByText('Feed the dog').dragTo((page.locator('#drop-list')))

            // Option 2:
        await page.getByText('Clean my room').hover()
        await page.mouse.down()
        await page.locator('#drop-list').hover()
        await page.mouse.up()
    })