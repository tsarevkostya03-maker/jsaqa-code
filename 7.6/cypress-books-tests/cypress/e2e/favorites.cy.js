describe('Избранное', () => {
  const BOOK_TITLE = '1984'
  const BOOK_ID = '1'

  beforeEach(() => {
    // сбросить книгу из избранного, чтобы тест был детерминированным
    cy.request('DELETE', `http://localhost:7071/api/favorites/books/${BOOK_ID}`)
    cy.visit('/')
    cy.login('test@test.com', 'test')
  })

  it('добавляет книгу в избранное', () => {
    cy.addBookToFavorites(BOOK_TITLE)
    cy.openFavorites()
    cy.contains('.card', BOOK_TITLE).should('be.visible')
  })

  it('удаляет книгу из избранного', () => {
    cy.addBookToFavorites(BOOK_TITLE)
    cy.openFavorites()
    cy.removeFromFavorites(BOOK_TITLE)
    cy.contains('.card', BOOK_TITLE).should('not.exist')
  })

  it('сохраняет избранное после перезагрузки', () => {
    cy.addBookToFavorites(BOOK_TITLE)
    cy.reload()
    cy.openFavorites()
    cy.contains('.card', BOOK_TITLE).should('be.visible')
  })
})