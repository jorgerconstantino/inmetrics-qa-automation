import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

let response;

Given("que envio uma requisição GET para a API do Trello", () => {

    cy.request({
        method: "GET",
        url: "https://api.trello.com/1/actions/592f11060f95a3d3d46a987a"
    }).then((res) => {

        response = res;

    });

});

Then("o status da resposta deve ser 200", () => {

    expect(response.status).to.equal(200);

});

Then("devo exibir o nome da lista", () => {

    cy.log(response.body.data.list.name);

    console.log("Nome da Lista:", response.body.data.list.name);

});