
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';
import ExcelJS from 'exceljs';

Given('I send a GET request to the API endpoint', () => {
    cy.log('Sending GET request to the API endpoint...');
});

Then('I should receive a successful response with status code {int}', (statusCode) => {

    cy.request({
        method: 'GET',
        url: 'https://dogapi.dog/api/v2/breeds',
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    }).then((response) => {

        // 1. Vérification de la réponse API
        expect(response.status).to.eq(statusCode);
        expect(response.body).to.not.be.empty;
        expect(response.body).to.have.property('data');
        expect(response.body.data).to.be.an('array').and.have.length.greaterThan(0);
        expect(response.body).to.have.property('meta');
        expect(response.body.meta.pagination.current).to.eq(1);
        expect(response.body.meta.pagination.records).to.eq(283);
        expect(response.body).to.have.property('links');
        expect(response.body.links.self).to.contain('/breeds');

        // 2. Récupération des noms des races
        const dogNames = response.body.data.map((breed) => {
            return breed.attributes.name;
        });

        cy.log(dogNames);

        cy.writeFile('cypress/fixtures/dogs.csv', dogNames);

        cy.readFile('cypress/fixtures/dogs.csv').then((fileContent) => {
            cy.log(fileContent);
        });

        // 3. Préparation des données pour les tris
        const breeds = response.body.data.map(b => ({
            name: b.attributes.name,
            maxWeight: Math.max(
                b.attributes.male_weight?.max || 0,
                b.attributes.female_weight?.max || 0
            )
        }));

        // Tri alphabétique
        const sortedByName = [...breeds].sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        // Tri par poids maximum
        const sortedByWeight = [...breeds].sort(
            (a, b) => b.maxWeight - a.maxWeight
        );

        cy.log(
            'Breeds by weight:\n' +
            sortedByWeight.map(b => `- ${b.name}: ${b.maxWeight}kg`).join('\n')
        );

        // 4. Création du fichier CSV combiné
        const header = 'Breed,MaxWeight(kg)';

        const byNameSection = [
            'Sorted By Name',
            header,
            ...sortedByName.map(b => `${b.name},${b.maxWeight}`)
        ].join('\n');

        const byWeightSection = [
            'Sorted By Max Weight',
            header,
            ...sortedByWeight.map(b => `${b.name},${b.maxWeight}`)
        ].join('\n');

        const combined = byNameSection + '\n\n' + byWeightSection;

        cy.writeFile('cypress/fixtures/combined.csv', combined);

        // 5. Récupération des informations détaillées
        cy.log(JSON.stringify(response.body.data[0].attributes, null, 2));

        cy.log('Nombre de races : ' + response.body.data.length);

        const allBreeds = response.body.data.map(b => {
            const a = b.attributes;

            return {
                name: a.name || '',
                description: a.description || '',

                life: a.life
                    ? `${a.life.min} - ${a.life.max}`
                    : '',

                male_weight: a.male_weight
                    ? `${a.male_weight.min} - ${a.male_weight.max}`
                    : '',

                female_weight: a.female_weight
                    ? `${a.female_weight.min} - ${a.female_weight.max}`
                    : '',

                hypoallergenic: a.hypoallergenic,

                origin: a.origin
                    ? `${a.origin.country || ''} - ${a.origin.region || ''} - ${a.origin.era || ''}`
                    : '',

                coat: a.coat
                    ? `${a.coat.type || ''} - ${a.coat.length || ''} - ${(a.coat.colors || []).join(', ')}`
                    : '',

                traits: a.traits
                    ? Object.entries(a.traits)
                        .map(([key, value]) => `${key}: ${value}`)
                        .join(' | ')
                    : '',

                other_names: (a.other_names || []).join(', '),

                recognized_by: (a.recognized_by || []).join(', '),

                sources: (a.sources || [])
                    .map(s => `${s.title || ''} - ${s.url || ''}`)
                    .join(' | '),

                images: (a.images || [])
                    .map(img => img.medium || img.url)
                    .filter(Boolean)
            };
        });

        cy.log(JSON.stringify(allBreeds[0].images, null, 2));
         
        // 6. Création du classeur Excel avec ExcelJS
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Dog Breeds');

        worksheet.columns = [
            { header: 'Name', key: 'name', width: 25 },
            { header: 'Description', key: 'description', width: 50 },
            { header: 'Life', key: 'life', width: 15 },
            { header: 'Male Weight', key: 'male_weight', width: 18 },
            { header: 'Female Weight', key: 'female_weight', width: 18 },
            { header: 'Hypoallergenic', key: 'hypoallergenic', width: 18 },
            { header: 'Origin', key: 'origin', width: 35 },
            { header: 'Coat', key: 'coat', width: 40 },
            { header: 'Traits', key: 'traits', width: 60 },
            { header: 'Other Names', key: 'other_names', width: 30 },
            { header: 'Recognized By', key: 'recognized_by', width: 30 },
            { header: 'Sources', key: 'sources', width: 50 },
            { header: 'Images', key: 'images', width: 25 }
        ];

        // 7. Ajout des races dans Excel
        allBreeds.forEach(breed => {
            worksheet.addRow({
                ...breed,
                images: ''
            });
        });

        // 8. Configuration de la hauteur des lignes
        allBreeds.forEach((breed, index) => {
            worksheet.getRow(index + 2).height = 80;
        });

        // 9. Téléchargement et insertion d'une image par race
        cy.wrap(allBreeds).each((breed, index) => {

            if (breed.images.length > 0) {

                const imageUrl = breed.images[0];

                expect(
                    imageUrl,
                    `URL de l'image pour ${breed.name}`
                ).to.be.a('string').and.not.be.empty;

                return cy.request({
                    url: imageUrl,
                    encoding: 'base64'
                }).then((imageResponse) => {

                    expect(imageResponse.status).to.eq(200);

                    const imageId = workbook.addImage({
                        base64: imageResponse.body,
                        extension: 'jpeg'
                    });

                    worksheet.addImage(imageId, {
                        tl: { col: 12, row: index + 1 },
                        ext: { width: 100, height: 80 }
                    });

                });
            }
        }).then(() => {

            // 10. Enregistrement après le téléchargement de toutes les images
            return workbook.xlsx.writeBuffer();

        }).then((buffer) => {

            return cy.writeFile(
    'cypress/fixtures/dog_breeds.xlsx',
    buffer.toString('base64'),
    {
        encoding: 'base64',
        timeout: 30000
    }
);

        }).then(() => {

            cy.log('Fichier Excel créé avec succès');
            cy.log('Nombre de lignes : ' + worksheet.rowCount);

        });

    });
});

