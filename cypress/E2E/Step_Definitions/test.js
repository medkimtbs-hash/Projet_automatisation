import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import vs_objects from '../Page_Objects/vsObjects'
Given(`I navigate to x`, () => {
    // [Given] Sets up the initial state of the system.
    cy.visit('https://code.visualstudio.com/thank-you?dv=win64user')
});
Then('I should see elements', () => {

    // [Then] Describes the expected outcome or result of the scenario.

    cy.get('div[class="thankyou-news-featured-text"]').should('be.visible')
});

Then('Header Navigation elements should be visible', () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(vs_objects.feature_btn).should('be.visible').and('contain.text', 'Features ')
});
Then('Docs button should be visible', () => {
    cy.get(vs_objects.feature_btn1).should('be.visible').and('contain.text', 'Docs ')
});
Then('Github button should be visible', () => {
    cy.get(vs_objects.feature_btn2).should('be.visible')
});
Then('linkedin button should be visible', () => {
    cy.get(vs_objects.feature_btn3).should('be.visible')
});
Then('YouTube button should be visible', () => {
    cy.get(vs_objects.feature_btn4).should('be.visible')
});