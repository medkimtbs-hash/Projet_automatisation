
import { Given } from '@badeball/cypress-cucumber-preprocessor';

Given('I login via API', () => {
cy.visit('https://demowebshop.tricentis.com');
    cy.request({
        method: 'POST',
        url: 'https://demowebshop.tricentis.com/login',
        form: true,
        body: {
            Email: 'medkimtbs@gmail.com',
            Password: '98231595',
            RememberMe: false
        },
        followRedirect: false
    }).then((response) => {  

        cy.log('Status : ' + response.status);

        expect(response.status).to.eq(302);

        
        cy.log('Location : ' + response.headers.location);  //Afficher la destination de redirection
        cy.log('Set-Cookie : ' + response.headers['set-cookie']); // afficher les cookies retounes
        cy.log('Response Body : ' + JSON.stringify(response.body)); // afficher le corps de la reponse

        // recuperer le cookie d auth
        cy.getCookie('NOPCOMMERCE.AUTH').then((cookie) => {  
            expect(cookie).to.not.be.null;    // verfier k lecookie existe
            cy.log('Cookie d authentification récupéré !');  // afficher le resultat
        });

    });

});
