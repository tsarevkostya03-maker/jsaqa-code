Cypress.Commands.add('login', (email, password) => {
  cy.contains('Log in').click()
  cy.get('#mail').type(email)
  cy.get('#pass').type(password)
  cy.contains('Submit').click()
})

Cypress.Commands.add('addBookToFavorites', (bookTitle) => {
  cy.contains('.card', bookTitle).within(() => {
    cy.contains('Add to favorite').click()
  })
})

Cypress.Commands.add('openFavorites', () => {
  cy.get('a[href="/favorites"]').click()
})

Cypress.Commands.add('removeFromFavorites', (bookTitle) => {
  cy.contains('.card', bookTitle).within(() => {
    cy.contains('Delete from favorite').click()
  })
})