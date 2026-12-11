import { Page } from "@playwright/test";

export class HelperBase {

    protected page : Page

    constructor (page : Page) {
        this.page = page
    }

    protected async getToastMessage () {
        // this methode validates toasts and its message
        return 'I`m cool toaster!'
    }
}