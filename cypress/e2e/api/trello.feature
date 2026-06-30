Feature: API Trello

  Scenario: Consultar ação no Trello

    Given que envio uma requisição GET para a API do Trello
    Then o status da resposta deve ser 200
    And devo exibir o nome da lista