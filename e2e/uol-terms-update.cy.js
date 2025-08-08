describe('Validação de data de atualização dos Termos de Uso na UOL', () => {
  it('Deve acessar os Termos de Uso e verificar a data de atualização', () => {
    cy.visit('https://www.uol.com.br')

    cy.contains('Política de Privacidade').scrollIntoView().should('be.visible').click()

    cy.origin('https://politica.uol.com.br', () => {
      cy.get('body').then(($body) => {
        const text = $body.text()
        const pattern = /última atualização:?\s*\d{1,2} de \w+ de 20\d{2}/i
        expect(text).to.match(pattern)
      })
    })
  })
})
