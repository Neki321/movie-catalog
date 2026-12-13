describe('Not found page', () => {
  it('shows 404 for an invalid address and leads back to the search', () => {
    cy.visit('/no/such/page')

    cy.contains('h1', 'Page not found').should('be.visible')

    cy.contains('a', 'Back to search').click()

    cy.location('pathname').should('eq', '/')
    cy.get('input[type="search"]').should('be.visible')
  })
})
