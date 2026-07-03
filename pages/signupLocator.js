export class SignupLocator {
    constructor(page) {
        this.page = page;

        // Title
        this.titleMr = page.locator('#id_gender1');
        this.titleMrs = page.locator('#id_gender2');

        // Account info
        this.name = page.locator('[data-qa="name"]');
        this.email = page.locator('[data-qa="email"]');
        this.password = page.locator('[data-qa="password"]');

        // Date of birth
        this.dobDay = page.locator('#days');
        this.dobMonth = page.locator('#months');
        this.dobYear = page.locator('#years');

        // Checkboxes
        this.newsletter = page.locator('#newsletter');
        this.optIn = page.locator('#optin');

        // Address info
        this.firstName = page.locator('[data-qa="first_name"]');
        this.lastName = page.locator('[data-qa="last_name"]');
        this.company = page.locator('[data-qa="company"]');
        this.address1 = page.locator('[data-qa="address"]');
        this.address2 = page.locator('[data-qa="address2"]');
        this.country = page.locator('[data-qa="country"]');
        this.state = page.locator('[data-qa="state"]');
        this.city = page.locator('[data-qa="city"]');
        this.zipcode = page.locator('[data-qa="zipcode"]');
        this.mobileNumber = page.locator('[data-qa="mobile_number"]');

        // Submit
        this.createAccount = page.locator('[data-qa="create-account"]');

        // Page heading
        this.accountInfoHeading = page.locator('h2 b').filter({ hasText: 'Enter Account Information' });
    }
}