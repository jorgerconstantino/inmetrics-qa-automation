import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que acesso a página de login", () => {

    cy.visit("https://www.automationexercise.com/login");

});

When("informo um usuário e senha válidos", () => {

    cy.get('[data-qa="login-email"]')
      .type("teste2021@teste.com.br");

    cy.get('[data-qa="login-password"]')
      .type("teste");

});

When("clico no botão Login", () => {

    cy.get('[data-qa="login-button"]').click();

});

Then("devo visualizar minha conta autenticada", () => {

    cy.contains("Logged in as").should("be.visible");

});