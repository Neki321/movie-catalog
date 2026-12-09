describe('Empty start', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('shows the search form', () => {
    cy.contains('h1', 'Find your movie').should('be.visible')
    cy.get('input[type="search"]').should('be.visible')
  })

  it('shows zero results and no movie cards', () => {
    cy.contains('0 movies found').should('be.visible')
    cy.get('article').should('not.exist')
  })
})
