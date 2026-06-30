import { When, Then } from "@badeball/cypress-cucumber-preprocessor";


When("adiciona o produto {string} ao carrinho", (produto) => {

    cy.contains("Products").click();

    cy.get("#search_product").type(produto);

    cy.get("#submit_search").click();

    cy.contains(produto)
      .parents(".product-image-wrapper")
      .contains("Add to cart")
      .click();

    cy.contains("View Cart")
      .should("be.visible")
      .click();

});

Then("o produto deve estar presente no carrinho", () => {

    cy.contains("Blue Top").should("be.visible");

});