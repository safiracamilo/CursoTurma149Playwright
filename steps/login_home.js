import { test, expect } from '@playwright/test'

import { parse } from 'csv-parse/sync'; // leitura do csv
import { readFileSync } from 'fs'; // leitura de arquivos no disco do computrador

import HomePage from '../pages/home.page.js'
import ReservePage from '../pages/reserve.page.js'
import PurchasePage from '../pages/purchase.page.js'
import ConfirmationPage from '../pages/confirmation.page.js'
import LoginPage from '../pages/login.page.js'


const massa = parse(readFileSync('data/csv/login.csv'), {
    columns: true,
    skip_empty_lines: true,
    trim: true,
})
massa.forEach(({ email,
    password }) => {




    test(`Fazer Logoin ${email} senha ${password}`, async ({ page }) => {
        //instancia os objeto Page  Objeto Page 
        const homePage = new HomePage(page);
        const login = new LoginPage(page);


   
        //Pagina Principal - Home
        await page.goto('https://blazedemo.com/login');
        await login.prencher_email(email);
        await login.prencher_senha(password);

        //Pagina de Valiação - Login
        await expect(page).toHaveURL(login.url);
        await expect(login.mensagem).toHaveText('419');

    })
})