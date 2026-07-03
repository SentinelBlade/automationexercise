export class TopNavLocator {
    constructor(page) {
        this.page = page;

        this.logo = page.locator('.logo a');
        this.home = page.locator('.shop-menu a[href="/"]');
        this.products = page.locator('.shop-menu a[href="/products"]');
        this.cart = page.locator('.shop-menu a[href="/view_cart"]');
        this.signupLogin = page.locator('.shop-menu a[href="/login"]');
        this.testCases = page.locator('.shop-menu a[href="/test_cases"]');
        this.apiTesting = page.locator('.shop-menu a[href="/api_list"]');
        this.videoTutorials = page.locator('.shop-menu a[href="https://www.youtube.com/c/AutomationExercise"]');
        this.contactUs = page.locator('.shop-menu a[href="/contact_us"]');
        this.loggedInAs = page.locator('.shop-menu a b');
        this.deleteAccount = page.locator('.shop-menu a[href="/delete_account"]');
        this.logout = page.locator('.shop-menu a[href="/logout"]');
    }
}