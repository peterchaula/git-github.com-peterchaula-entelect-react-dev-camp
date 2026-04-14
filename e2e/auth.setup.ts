import {test as setup} from "@playwright/test";

setup("authenticate", async({page}) => {
    await page.goto("/home")

    await page.context().storageState({path: "tests/.auth/user.json"})
})