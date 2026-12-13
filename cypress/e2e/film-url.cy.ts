describe('Film address', () => {
  it('opens the film page when the address is opened', () => {
    cy.visit('/film/7')

    cy.contains('h1', 'Inception').should('be.visible')
  })

  it('changes the address on click and returns with the browser back button', () => {
    cy.visit('/search/inception')
    cy.contains('button', 'Inception').click()

    cy.location('pathname').should('eq', '/film/7')

    cy.go('back')

    cy.location('pathname').should('eq', '/search/inception')
    cy.contains('1 movie found').should('be.visible')
  })

  it('shows 404 for a film that does not exist', () => {
    cy.visit('/film/999999')

    cy.contains('h1', 'Page not found').should('be.visible')
  })
})
