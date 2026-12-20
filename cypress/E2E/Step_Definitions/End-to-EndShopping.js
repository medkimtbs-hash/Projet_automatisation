
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import End_to_EndShopping_objects from '../Page_Objects/End_to_EndShopping_objects';
import login_objects from '../Page_Objects/login_objects';
import search_objects from '../Page_Objects/search_objects';
import product_objects from '../Page_Objects/product_objects';


Given('I am on the product page', () => {
    cy.contains('a', 'Books').first().click();
    cy.get(product_objects.book_name).filter(':visible').first().click();
});

When('I select the product options and add it to the cart', () => {
    cy.get(product_objects.quantity_input).clear().type('2');
    cy.get(product_objects.add_to_cart_btn).click();
});

Then('the product should be successfully added to the cart', () => {
    cy.get('.bar-notification.success')
        .should('be.visible')
        .and('contain', 'The product has been added to your shopping cart');
});

When('I proceed to checkout', () => {
    cy.get('a[href="/cart"]').first().click();
    cy.get(End_to_EndShopping_objects.checkout_checkbox).check();
    cy.get(End_to_EndShopping_objects.checkout_button).click();
});

When('I complete the address step', () => {
    cy.get('body').then(($body) => {
        if ($body.find(End_to_EndShopping_objects.billing_address + ':visible').length > 0) {
               cy.log('BRANCHE 1 : adresse enregistrée');
            // Adresse deja enregistree
            cy.get(End_to_EndShopping_objects.billing_address + ':visible')
                .invoke('val')
                .then((address) => {
                    if (address !== '') {
                        cy.get(End_to_EndShopping_objects.billing_address + ':visible').select(address);
                    }
                });

            cy.get(End_to_EndShopping_objects.billing_continue_btn).click();

        } else {
            cy.log('BRANCHE 2 : nouvelle adresse');
            // Nouvelle adresse
            cy.get(End_to_EndShopping_objects.country).select('33');
            cy.get(End_to_EndShopping_objects.city).type('Paris');
            cy.get(End_to_EndShopping_objects.address1).type('10 rue de Paris');
            cy.get(End_to_EndShopping_objects.postal_code).type('75001');
            cy.get(End_to_EndShopping_objects.phone_number).type('0612345678');

            cy.get(End_to_EndShopping_objects.billing_continue_btn).click();
        }
    });
});

When('I complete the payment step and confirm the order', () => {

    // Shipping address
    cy.get(End_to_EndShopping_objects.shipping_address_continue_btn).click();

    // Shipping method
    cy.get(End_to_EndShopping_objects.shipping_method).check();
    cy.get(End_to_EndShopping_objects.shipping_method_continue_btn).click();

    // Payment method
    cy.get(End_to_EndShopping_objects.payment_method).check();
    cy.get(End_to_EndShopping_objects.payment_method_continue_btn).click();

    // Payment information
    cy.get(End_to_EndShopping_objects.card_type).select('MasterCard');
    cy.get(End_to_EndShopping_objects.cardholder_name).type('Test User');
    cy.get(End_to_EndShopping_objects.card_number).type('4111111111111111');
    cy.get(End_to_EndShopping_objects.expiration_date_month_list).select('12');
    cy.get(End_to_EndShopping_objects.expiration_date_year_list).select('2028');
    cy.get(End_to_EndShopping_objects.card_code).type('123');

    cy.get(End_to_EndShopping_objects.payment_information_continue_btn).click();

    // Confirm order
    cy.get(End_to_EndShopping_objects.confirm_btn).click();
});

Then('the order should be successfully placed', () => {
    cy.contains('Your order has been successfully processed!')
        .should('be.visible');
});







 