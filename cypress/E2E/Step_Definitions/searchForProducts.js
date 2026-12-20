import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import search_objects from '../Page_Objects/search_objects';

When('I enter {string} in the search box and click search', (keyword) => {
    cy.get(search_objects.recherche_input).clear().type(keyword);
    cy.get(search_objects.search_btn).click();
});

Then('Search Result should contain {string}', (expected_product) => {

   cy.get('body').should('contain', expected_product);


});