describe('Search by title', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('finds movies after clicking Search', () => {
    cy.get('input[type="search"]').type('dark')
    cy.get('button[type="submit"]').click()

    cy.contains('2 movies found').should('be.visible')
    cy.get('article').should('have.length', 2)
    cy.contains('article', 'The Dark Knight').should('be.visible')
    cy.contains('article', 'The Dark Knight Rises').should('be.visible')
  })

  it('searches when Enter is pressed', () => {
    cy.get('input[type="search"]').type('memento{enter}')

    cy.contains('1 movie found').should('be.visible')
    cy.contains('article', 'Memento').should('be.visible')
  })

  it('searches while typing, without pressing Enter', () => {
    cy.get('input[type="search"]').type('memento')

    cy.contains('1 movie found').should('be.visible')
    cy.location('pathname').should('eq', '/search/memento')
    cy.focused().should('have.attr', 'type', 'search')
  })

  it('shows an error when the request fails', () => {
    cy.intercept('GET', '**/search/movie?*', { statusCode: 500 })

    cy.get('input[type="search"]').type('dark{enter}')

    cy.get('[role="alert"]').should('contain.text', 'Could not load movies')
  })

  it('shows zero results when nothing matches', () => {
    cy.get('input[type="search"]').type('no such movie{enter}')

    cy.contains('0 movies found').should('be.visible')
    cy.get('article').should('not.exist')
  })
})
