
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import login_objects from '../Page_Objects/login_objects';

Given('I am on the login page', () => {
    // Sets up the initial state of the system.
    cy.visit(login_objects.url_env);
});

When('I enter valid credentials', () => {
    // Describes the action that triggers the scenario.
    cy.get(login_objects.email_input)
        .should('be.visible')
        .and('have.attr', 'name', 'Email')
        .type(login_objects.login_email);

    cy.get(login_objects.password_input)
        .should('be.visible')
        .and('have.attr', 'type', 'password')
        .type(login_objects.login_password);

    cy.get(login_objects.login_btn).click();
});

Then('I should be Logged In', () => {
    // Verifies the expected result.
    cy.get(login_objects.Home_header)
        .should('be.visible')
        .and('contain.text', 'Log out')
        .and('contain.text', login_objects.login_email);
});

