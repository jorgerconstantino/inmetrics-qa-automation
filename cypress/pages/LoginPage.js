class LoginPage {

    acessar(){

        cy.visit("https://www.automationexercise.com/login");

    }

    informarEmail(email){

        cy.get('[data-qa="login-email"]').type(email);

    }

    informarSenha(senha){

        cy.get('[data-qa="login-password"]').type(senha);

    }

    clicarLogin(){

        cy.get('[data-qa="login-button"]').click();

    }

    validarLogin(){

        cy.contains("Logged in as").should("be.visible");

    }

}

export default new LoginPage();