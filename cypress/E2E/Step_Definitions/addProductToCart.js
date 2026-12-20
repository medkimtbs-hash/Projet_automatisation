

import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import product_objects from '../Page_Objects/product_objects';

Given('I navigate to product page', () => {
    cy.contains('a', 'Books').first().click();
    cy.get(product_objects.book_name).first().click();
});

When('I select product options and add to cart', () => {
    cy.get(product_objects.quantity_input).clear().type('2');
    cy.get(product_objects.add_to_cart_btn).click();
});

Then('product should be added', () => {
    cy.get('.bar-notification.success')
        .should('be.visible')
        .and('contain', 'The product has been added to your shopping cart');
});
