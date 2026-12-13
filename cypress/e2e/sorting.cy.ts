describe('Sorting', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.get('input[type="search"]').type('dark{enter}')
  })

  it('sorts by rating by default', () => {
    cy.contains('button', 'Rating').should('have.attr', 'aria-pressed', 'true')
    cy.get('article h3').eq(0).should('have.text', 'The Dark Knight')
    cy.get('article h3').eq(1).should('have.text', 'The Dark Knight Rises')
  })

  it('puts the newest movie first when sorted by release date', () => {
    cy.contains('button', 'Release Date').click()

    cy.contains('button', 'Release Date').should('have.attr', 'aria-pressed', 'true')
    cy.get('article h3').eq(0).should('have.text', 'The Dark Knight Rises')
    cy.get('article h3').eq(1).should('have.text', 'The Dark Knight')
  })
})
