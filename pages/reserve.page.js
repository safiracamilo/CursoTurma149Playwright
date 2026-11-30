class ReservePage{

    //Mapeamento elementos

    constructor(page){
        this.page = page //plawrigth
        this.url = /reserve/
        this.titulosecao = 'h3'
        this.btnEscolher = 'Choose This Flight'
    }

    // Localiza uma linha e clica no botaão de escolher voo
    async selecionar_voo(fligth, airlene,departs, arrives, price){
        await this.page.getByRole('row', 
            { name: `Choose This Flight 
                ${fligth} 
                ${airlene} 
                ${departs}
                ${arrives}
                ${price}
                ` }).getByRole('button').click();
}
}

 module.exports = ReservePage 
 //export default ReservePage // Torna a classe visivel
 