import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que o usuário está logado", () => {

    cy.login();

});

When("pesquisa pelo produto {string}", (produto) => {

    cy.contains("Products").click();

    cy.get("#search_product").type(produto);

    cy.get("#submit_search").click();

});

Then("o produto deve ser exibido na lista de resultados", () => {

    cy.contains("Blue Top").should("be.visible");

});