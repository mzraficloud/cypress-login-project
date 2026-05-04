import LoginPage from '../pages/LoginPage'

describe('Login Tests', () => {

  beforeEach(() => {
    LoginPage.visit()
  })

  it('Login success', () => {
    LoginPage.enterUsername('admin')
    LoginPage.enterPassword('1234')
    LoginPage.clickCaptcha()
    LoginPage.submit()

    LoginPage.getMessage().should('contain', 'Login success')
  })

  it('Login failed', () => {
    LoginPage.enterUsername('admin')
    LoginPage.enterPassword('wrong')
    LoginPage.clickCaptcha()
    LoginPage.submit()

    LoginPage.getMessage().should('contain', 'Login failed')
  })

  it('Captcha required', () => {
    LoginPage.enterUsername('admin')
    LoginPage.enterPassword('1234')
    LoginPage.submit()

    LoginPage.getMessage().should('contain', 'Captcha required')
  })

})