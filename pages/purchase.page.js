class PurchasePage{

    //Mapeamento elementos

    constructor(page){

        this.page = page //plawrigth
        this.url= /purchase/
        this.titulosecao = 'h2'
        this.name = '#inputName'
        this.cardType = '#cardType'
        this.rememberMe = '#rememberMe'
        this.btnPurchaseFlight = '.btn-primary'
    }

    async prencher_nome(nome){
        await this.page.locator(this.name).fill(nome)
    }

    async selecionar_babdeura(bandeira){
        await this.page.locator(this.cardType).selectOption(bandeira)
    }

    async lembrar_de_mim(){
        await this.page.locator(this.rememberMe).check()
    }
     async clicar_para_concluir_compra(){
        await this.page.locator(this.btnPurchaseFlight).click()
    }

    }
 module.exports = PurchasePage 