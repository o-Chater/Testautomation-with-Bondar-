import { Page } from '@playwright/test';
import { NavigationPage } from '../page-objects/navigation-page';
import { FormlayoutsPage } from '../page-objects/form-layouts-page';
import { DatePickerPage } from '../page-objects/datepicker-page';

export class PageManager {
    readonly navigateTo : NavigationPage
    readonly formLayoutsPage : FormlayoutsPage
    readonly datePickerPage : DatePickerPage

    constructor (page: Page) {
        this.navigateTo = new NavigationPage(page)
        this.formLayoutsPage = new FormlayoutsPage(page)
        this.datePickerPage = new DatePickerPage(page)
    }

}