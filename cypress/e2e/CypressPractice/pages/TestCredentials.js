export function getCredentials() {
  return cy.env(['EMAIL', 'PASSWORD']).then(({ EMAIL, PASSWORD }) => {
    expect(EMAIL, 'CYPRESS_EMAIL secret').to.be.a('string').and.not.empty
    expect(PASSWORD, 'CYPRESS_PASSWORD secret').to.be.a('string').and.not.empty

    return { email: EMAIL, password: PASSWORD }
  })
}
