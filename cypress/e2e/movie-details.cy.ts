describe('Movie details', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.contains('button', 'Genre').click()
    cy.get('input[type="search"]').type('action{enter}')
    cy.contains('button', 'Inception').click()
  })

  it('opens the movie with recommended movies', () => {
    cy.contains('h1', 'Inception').should('be.visible')
    cy.title().should('match', /^Inception \| Movie Catalog/)
    cy.contains(/\d+ min/).should('be.visible')
    cy.contains('Films similar to Inception').should('be.visible')
    cy.contains('article', 'The Dark Knight').should('be.visible')
    cy.get('input[type="search"]').should('not.exist')
  })

  it('opens another movie from the similar list', () => {
    cy.contains('button', 'The Matrix').click()

    cy.contains('h1', 'The Matrix').should('be.visible')
    cy.window().its('scrollY').should('eq', 0)
  })

  it('returns to the search results', () => {
    cy.contains('button', 'Back to search').click()

    cy.get('input[type="search"]').should('have.value', 'action')
    cy.contains('7 movies found').should('be.visible')
  })
})
