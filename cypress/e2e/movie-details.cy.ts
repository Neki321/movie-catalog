describe('Movie details', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.get('input[type="search"]').type('inception{enter}')
    cy.contains('button', 'Inception').click()
  })

  it('opens the movie with similar movies of the same genre', () => {
    cy.contains('h1', 'Inception').should('be.visible')
    cy.contains('More films by Action genre').should('be.visible')
    cy.contains('article', 'The Dark Knight').should('be.visible')
    cy.get('input[type="search"]').should('not.exist')
  })

  it('opens another movie from the similar list', () => {
    cy.contains('button', 'The Matrix').click()

    cy.contains('h1', 'The Matrix').should('be.visible')
  })

  it('returns to the search results', () => {
    cy.contains('button', 'Back to search').click()

    cy.get('input[type="search"]').should('have.value', 'inception')
    cy.contains('1 movie found').should('be.visible')
  })
})
