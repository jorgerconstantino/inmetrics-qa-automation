Feature: Adição de produto ao carrinho

  Scenario: Adicionar produto ao carrinho

    Given que o usuário está logado

    When adiciona o produto "Blue Top" ao carrinho

    Then o produto deve estar presente no carrinho