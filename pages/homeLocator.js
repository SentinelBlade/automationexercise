export class HomeLocator {
    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator('title');
    }
}