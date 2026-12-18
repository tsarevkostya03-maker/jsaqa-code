describe('Страница книг', () => {
  it('успешно отображается', () => {
    cy.visit('/')
    cy.contains('Books list').should('be.visible')
  })
})