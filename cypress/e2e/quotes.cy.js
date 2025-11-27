describe('Quotes to Scrape – UI testid', () => {


  it('Laeb avalehe ja kuvab vähemalt ühe tsitaadi', () => {
    cy.visit('https://quotes.toscrape.com');
    cy.get('.quote').should('have.length.greaterThan', 0);
  });


  it('Liigub järgmisele lehele ja kuvab uusi tsitaate', () => {
    cy.visit('https://quotes.toscrape.com');
    cy.contains('Next').click();
    cy.url().should('include', 'page/2');
  });


  it('Kuvab esimese tsitaadi autori nime', () => {
  cy.visit('https://quotes.toscrape.com');

  cy.get('.quote').first().find('small.author')
    .should('be.visible')
    .and('not.be.empty');
});


  it('Avab login lehe', () => {
    cy.visit('https://quotes.toscrape.com');
    cy.contains('Login').click();
    cy.url().should('include', '/login');
    cy.get('form').should('be.visible');
  });


  it('Ei luba vale parooliga sisse logida', () => {
    cy.visit('https://quotes.toscrape.com/login');
    cy.get('#username').type('kasutaja');
    cy.get('#password').type('valeparool');
    cy.get('input[type="submit"]').click();


    cy.url().should('eq', 'https://quotes.toscrape.com/');
  });


  it('Avab inspirational tagi lehe', () => {
    cy.visit('https://quotes.toscrape.com');
    cy.contains('inspirational').click();
    cy.url().should('include', '/tag/inspirational');
    cy.get('.quote').should('have.length.greaterThan', 0);
  });

  it('Kuvab Top Ten Tags sektsiooni', () => {
    cy.visit('https://quotes.toscrape.com');
    cy.contains('Top Ten tags').should('be.visible');
    cy.get('.tags-box').find('a').should('have.length.greaterThan', 5);
  });

});
