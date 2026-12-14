describe('Search by genre', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.contains('button', 'Genre').click()
  })

  it('marks Genre as the active search type', () => {
    cy.contains('button', 'Genre').should('have.attr', 'aria-pressed', 'true')
    cy.contains('button', 'Title').should('have.attr', 'aria-pressed', 'false')
  })

  it('finds movies by genre', () => {
    cy.get('input[type="search"]').type('thriller{enter}')

    cy.contains('5 movies found').should('be.visible')
    cy.get('article').should('have.length', 5)
    cy.contains('article', 'Memento').should('be.visible')
    cy.contains('article', 'Parasite').should('be.visible')
  })

  it('keeps searching by genre after a page reload', () => {
    cy.get('input[type="search"]').type('thriller{enter}')
    cy.contains('5 movies found').should('be.visible')

    cy.reload()

    cy.contains('button', 'Genre').should('have.attr', 'aria-pressed', 'true')
    cy.contains('5 movies found').should('be.visible')
  })

  it('shows the movies of a genre chosen from the list', () => {
    cy.get('select').select('Thriller')

    cy.location('pathname').should('eq', '/search/Thriller')
    cy.location('search').should('eq', '?by=genre')
    cy.contains('5 movies found').should('be.visible')
  })

  it('clears the results when No genre is chosen', () => {
    cy.get('select').select('Thriller')
    cy.contains('5 movies found').should('be.visible')

    cy.get('select').select('No genre')

    cy.location('pathname').should('eq', '/')
    cy.get('input[type="search"]').should('have.value', '')
    cy.contains('0 movies found').should('be.visible')
  })

  it('does not match a title when searching by genre', () => {
    cy.get('input[type="search"]').type('inception{enter}')

    cy.contains('0 movies found').should('be.visible')
    cy.get('article').should('not.exist')
  })

  it('searches by a genre clicked on a card', () => {
    cy.get('input[type="search"]').type('thriller{enter}')

    cy.contains('article', 'Memento').contains('button', 'Mystery').click()

    cy.location('pathname').should('eq', '/search/Mystery')
    cy.location('search').should('eq', '?by=genre')
    cy.get('input[type="search"]').should('have.value', 'Mystery')
  })
})
