Feature: Busca de Produtos

  Scenario: Buscar produto existente
    Given que o usuário está logado
    When pesquisa pelo produto "Blue Top"
    Then o produto deve ser exibido na lista de resultados