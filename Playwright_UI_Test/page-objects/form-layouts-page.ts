import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./helper-base";


export class FormlayoutsPage extends HelperBase{


    constructor(page: Page) {
           super(page)
    }

    async submitUsingTheGridForm(email: string, password: string, optionText: string) {
        const usingTheGridForm = this.page.locator('nb-card', { hasText: 'Using the Grid' });

        await usingTheGridForm.getByRole('textbox', { name: 'Email' }).fill(email)
        await usingTheGridForm.getByRole('textbox', { name: 'Password' }).fill(password);
        await usingTheGridForm.getByLabel(optionText).check({ force: true });
        await usingTheGridForm.getByRole('button', { name: 'Sign in' }).click();

        const toastMessage = await this.getToastMessage()
        console.log(toastMessage)
    }


    async  inlineForm(FullName: string, email: string, rememberMeCheckBox: boolean) {
    const inlineForm = this.page.locator('nb-card', {hasText: 'Inline form'})

    await inlineForm.getByRole('textbox', {name: 'Jane Doe'}).fill(FullName)
    await inlineForm.getByRole('textbox', {name: 'Email'}).fill(email)

    if(rememberMeCheckBox){
        await inlineForm.getByRole('checkbox', {name: 'Remember me'}).check({force: true})
    }

    await inlineForm.getByRole("button", {name: 'Submit'}).click()
    }
}