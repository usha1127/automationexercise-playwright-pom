import { Page, Locator } from '@playwright/test';
export class SignupPage{
    readonly page: Page;
    readonly nameInputSignup: Locator;
    readonly emailInputSignup: Locator;
    readonly signupButton: Locator;

    constructor (page: Page){
        this.page = page;
        this.nameInputSignup = page.getByTestId('signup-name');
        this.emailInputSignup = page.getByTestId('signup-email');
        this.signupButton = page.getByTestId('signup-button');
    }
    async goto(){
        await this.page.goto('/login')
    }
    async signup (name: string, email: string){
        await this.nameInputSignup.fill(name);
        await this.emailInputSignup.fill(email);
        await this.signupButton.click();
    }

}