import { test as base} from '@playwright/test';
import { PageManager } from './page-objects/page-manager';


type FixtureType = {
    pom: PageManager
}


export const test = base.extend<FixtureType>({

    pom: async ({ page }, use) => {
        await page.goto("/")
        const pom = new PageManager(page)
        await use(pom)
    }

})





// Fixtures ist das zentrale Konzept: Alles, was ein Test braucht, bekommt er als Fixture. Statt beforeEach/afterEach 
// gibst du im Test einfach an, was du brauchst, und Playwright baut es auf und räumt es danach wieder ab.
// USE fixtures to set up and tear down the test environment. Fixtures can be used to create reusable components that 
// can be shared across multiple tests.