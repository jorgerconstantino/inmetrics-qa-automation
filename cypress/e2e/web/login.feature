Feature: Login

  #Como um cliente da plataforma
  #Quero realizar autenticação no sistema
  #Para acessar minha área logada

  Scenario: Login com credenciais válidas
    Given que acesso a página de login
    When informo um usuário e senha válidos
    And clico no botão Login
    Then devo visualizar minha conta autenticada