import { Page, Locator } from '@playwright/test';
export class LoginPage {
    /* this class will store the page. 
    readonly = after it's set once, it doesn't change.*/
    readonly page: Page;
    readonly emailInputLogin: Locator;
    readonly passwordInputLogin: Locator;
    readonly loginButton: Locator;

    constructor(page: Page){
        //saves the test's page into the class, so all its methods can use it.
        this.page = page;
        this.emailInputLogin = page.getByTestId('login-email');
        this.passwordInputLogin = page.getByTestId('login-password');
        this.loginButton = page.getByRole('button',{name:'Login'});
    }
    async goto(){
        await this.page.goto('/login')
    }
    async login (email: string, password: string){
        await this.emailInputLogin.fill(email);
        await this.passwordInputLogin.fill(password);
        await this.loginButton.click();
    }
}