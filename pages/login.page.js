export default class LoginPage {
    constructor(page) {
        this.page = page;
        this.url = 'https://blazedemo.com/login';
        this.email = page.locator('#email');
        this.password = page.locator('#password');
        this.btnLogin = page.locator('.btn-primary');

        // Certifique-se de que esta linha existe e aponta para o elemento do erro 419:
        this.mensagem = page.locator('.code'); // ou o seletor correspondente ao texto "419" / "Page Expired"
    }

    async prencher_email(email) {
        await this.email.fill(email);
    }

    async prencher_senha(password) {
        await this.password.fill(password);
        await this.btnLogin.click(); // Importante clicar no botão para enviar o formulário!
    }
}