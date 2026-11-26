const { test, expect } = require('../support')

test('Deve logar como administrador', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', 'pwd123')
    await page.movies.isLoggedIn()
})

test('Não deve logar quando email é inválido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('www.jhonzombieplus.com.br', 'pwd123')

    await page.login.alertHaveText("Email incorreto")
})

test('Não deve logar com senha inválida', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', 'invalidPassword123')

    const message = "Oops!Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente."
    await page.toast.containText(message)
})

test('Não deve logar quando o email não é preenchido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('', 'invalidPassword123')

    await page.login.alertHaveText("Campo obrigatório")
})

test('Não deve logar quando a senha não é preenchida', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', '')

    await page.login.alertHaveText("Campo obrigatório")
})

test('Não deve logar quando nenhum campo é preenchido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('', '')

    await page.login.alertHaveText(["Campo obrigatório", "Campo obrigatório"])
})
