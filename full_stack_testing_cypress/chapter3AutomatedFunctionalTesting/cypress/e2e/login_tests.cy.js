import { LoginPage } from "../integration/page-objects/login-page";
import { HomePage } from "../integration/page-objects/home-page";

describe('example to-do app', () => {
    const loginPage = new LoginPage();
    const homePage = new HomePage();

    beforeEach(() => {
        cy.visit('https://www.automationexercise.com/login');
    });

    it('should login and land on the home page', () => {
        // Using Cypress environment variables for credentials
        // Set in cypress.config.js or via command line: cypress run --env TEST_EMAIL=xxx,TEST_PASSWORD=xxx
        const email = Cypress.env('TEST_EMAIL') || 'test1234@test1234.com';
        const password = Cypress.env('TEST_PASSWORD') || 'test1234';
        
        if (!Cypress.env('TEST_EMAIL')) {
            cy.log('WARNING: TEST_EMAIL not set in environment. Using default.');
        }
        
        loginPage.login(email, password);
        homePage.getTitle().should('have.string', 'Automation Exercise');
    });
});
