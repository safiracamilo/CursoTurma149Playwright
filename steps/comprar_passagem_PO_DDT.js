const { test, expect } = require('@playwright/test');

import { parse } from 'csv-parse/sync'; // leitura do csv
import { readFileSync } from 'fs'; // leitura de arquivos no disco do computrador

import HomePage from '../pages/home.page.js'
import ReservePage from '../pages/reserve.page.js'
import PurchasePage from '../pages/purchase.page.js'
import ConfirmationPage from '../pages/confirmation.page.js'



const massa = parse(readFileSync('data/csv/vendas.csv'), {
    columns: true,
    trim: true
})

for (const {
    origem,
    destino,
    fligth,
    airlene,
    departs,
    arrives,
    price,
    name,
    cardType,
    amount
} of massa) {
    test(`Comprar Passagem PO DDT - ${origem} para ${destino}`, async ({ page }) => {
        //instancia os objeto Page  Objeto Page 
        const homePage = new HomePage(page);
        const reservePage = new ReservePage(page);
        const purchasePage = new PurchasePage(page);
        const confirmationPage = new ConfirmationPage(page);


        //Pagina Principal - Home
        await page.goto('https://blazedemo.com');
        await homePage.selecionar_viagem(origem, destino);

        //Pagina de Reserva - Reserve
        await expect(page).toHaveURL(reservePage.url);
        await expect(page.locator(reservePage.titulosecao)).toHaveText(`Flights from ${origem} to ${destino}:`);

        await reservePage.selecionar_voo(fligth, airlene, departs, arrives, price);

        //Pagina de Compra - Purchase
        await expect(page).toHaveURL(purchasePage.url);
        await expect(page.locator(purchasePage.titulosecao))
            .toHaveText(`Your flight from TLV to SFO has been reserved.`);


        //Pagina de Confirmação - Confirmation
        await purchasePage.prencher_nome(name);
        await purchasePage.selecionar_babdeura(cardType);
        await purchasePage.lembrar_de_mim();
        await purchasePage.clicar_para_concluir_compra();


        //Pagina de Confirmação - Confirmation
        await expect(page).toHaveURL(confirmationPage.url);
        await expect(page.locator(confirmationPage.mensagem))
            .toHaveText('Thank you for your purchase today!');
        await expect(page.getByRole('row', { name: `${confirmationPage.labelprice} ${amount}`, exact: true })).toBeVisible();

    })
}