import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json'

// test.beforeEach( async ({page}) => {
//   await page.route("*/**/api/tags", async (route) => {
//     // const tags = {
//     //   "tags": [
//     //       "Automation",
//     //       "Playwright",
//     //       "Chater"
//     //   ]
//     // }
//     await route.fulfill({
//     // body : JSON.stringify(tags),
//     json : tags
//     })
//   })

//   await page.route('*/**/api/articles*', async route => {
//     const response = await route.fetch()
//     const responsJSON = await response.json()
//     responsJSON.articles[0].title = "This is a Mock title for the first article"
//     responsJSON.articles[0].description = "This is a Mock description for the first article"
//   await route.fulfill({
//    json: responsJSON
//   })

//   })

//   await page.goto('https://conduit.bondaracademy.com/');
// })

test('has text', async ({ page }) => {
  await page.route("*/**/api/tags", async (route) => {
    // const tags = {
    //   "tags": [
    //       "Automation",
    //       "Playwright",
    //       "Chater"
    //   ]
    // }
    await route.fulfill({
    // body : JSON.stringify(tags),
    json : tags
    })
  })

  await page.route('*/**/api/articles*', async route => {
    const response = await route.fetch()
    const responsJSON = await response.json()
    responsJSON.articles[0].title = "This is a Mock title for the first article"
    responsJSON.articles[0].description = "This is a Mock description for the first article"
  await route.fulfill({
   json: responsJSON
    })
  })

  await page.goto('https://conduit.bondaracademy.com/');

  await expect(page.locator('.navbar-brand')).toHaveText(/conduit/);
  await expect(page.locator('.sidebar .tag-pill')).toContainText(["Automation", "Playwright", "Chater"])
  await expect(page.locator('.article-preview h1').first()).toHaveText('This is a Mock title for the first article')
  await expect(page.locator('.article-preview p').first()).toHaveText('This is a Mock description for the first article')
});


test('Delete articel', async ({page, request}) => {
  const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data : {
    "user": {
        "email": "katter@katter.de",
        "password": "Queen100"
    }
    }
  })

  expect(loginResponse.status()).toBe(200)
  const loginResponseJson = await loginResponse.json()
  const token = loginResponseJson.user.token
  console.log(token)

  const newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data : {
    "article": {
        "title": "This is a mocking article",
        "description": "sdfsf",
        "body": "sdfsfsf",
        "tagList": []
        }
    },

    headers : {
      "authorization" : `Token ${token}`
    }
  })

  expect(newArticleResponse.status()).toEqual(201)

  await page.goto('https://conduit.bondaracademy.com/')
  // //await page.getByRole('link', { name: 'Sign in' }).click()
  // await page.getByText('Sign in').click()
  // await page.getByRole('textbox', {name : 'Email'}).fill('katter@katter.de')
  // await page.getByRole('textbox', {name : 'Password'}).fill('Queen100')
  // await page.getByRole('button', {name : 'Sign in'}).click()

  await page.locator('.article-preview h1').first().click()
  await page.getByRole('button', {name : 'Delete Article'}).first().click()
  await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')
  await expect(page.locator('.article-preview h1').first()).not.toContainText('This is a mocking article')

})

test('Delete article with API', async ({page, request}) => {
  await page.goto('https://conduit.bondaracademy.com/')
  // await page.getByText('Sign in').click()
  // await page.getByRole('textbox', {name : 'Email'}).fill('katter@katter.de')
  // await page.getByRole('textbox', {name : 'Password'}).fill('Queen100')
  // await page.getByRole('button', {name : 'Sign in'}).click()

  await page.getByText('New Article').click()
  await page.getByRole('textbox', {name : 'Title'}).fill('This is a mocking article')
  await page.getByRole('textbox', {name : "What's this article about?"}).fill('We can use API in Playwright')
  await page.getByRole('textbox', {name : 'Write your article (in markdown)'}).fill('This is a mocking article')
  await page.getByRole('button', {name :  'Publish Article' }).click()

  const createArticleResponse = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/')
  const articleResponseJson = await createArticleResponse.json()
  const slugID = await articleResponseJson.article.slug

  await expect(page.locator('.col-md-12 p')).toContainText('This is a mocking article')
  await page.getByText('Home').click()
  await expect(page.locator('.article-preview h1').first()).toContainText('This is a mocking article')

  const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data : {
    "user": {
        "email": "katter@katter.de",
        "password": "Queen100"
    }
    }
  })

  expect(loginResponse.status()).toBe(200)
  const loginResponseJson = await loginResponse.json()
  const token = loginResponseJson.user.token

  const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`, {
    headers : {
      "authorization" : `Token ${token}`
    }
  })

  expect(deleteArticleResponse.status()).toEqual(204)
  
})