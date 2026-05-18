describe('Form Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234');
    
    // Open Card Sets page 
    cy.get('#cardSetPage').click(); 

    // Open first study set 
    cy.get('.cardSets').first().click();

    // Show hidden form 
    cy.get('[data-cy="toggle_form"]').click();
  });

  it('successfully submits Add Card Form', () => {
    cy.get('input[name="termInput"]').type('JavaScript');
    cy.get('input[name="descriptionInput"]').type('Programming language');

    cy.get('form').submit();

    cy.contains('JavaScript').should('exist');
  });

  it('shows error when Add Card Form inputs are empty', () => {
    cy.get('form').submit();

    cy.contains('EMPTY').should('exist');
  });
});