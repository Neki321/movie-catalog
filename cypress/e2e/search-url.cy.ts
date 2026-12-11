describe('Search address', () => {
  it('changes the address after a new search', () => {
    cy.visit('/')

    cy.get('input[type="search"]').type('dark knight{enter}')

    cy.location('pathname').should('eq', '/search/dark%20knight')
    cy.contains('2 movies found').should('be.visible')
  })

  it('performs the search when the address is opened', () => {
    cy.visit('/search/dark%20knight')

    cy.get('input[type="search"]').should('have.value', 'dark knight')
    cy.contains('2 movies found').should('be.visible')
  })

  it('keeps the address when the search type or sorting changes', () => {
    cy.visit('/search/dark')

    cy.contains('button', 'Genre').click()
    cy.contains('button', 'Release Date').click()

    cy.location('pathname').should('eq', '/search/dark')
    cy.contains('2 movies found').should('be.visible')
  })

  it('restores the previous search with the browser back button', () => {
    cy.visit('/')
    cy.get('input[type="search"]').type('dark{enter}')
    cy.contains('2 movies found').should('be.visible')
    cy.get('input[type="search"]').clear().type('memento{enter}')
    cy.contains('1 movie found').should('be.visible')

    cy.go('back')

    cy.get('input[type="search"]').should('have.value', 'dark')
    cy.contains('2 movies found').should('be.visible')
  })
})
