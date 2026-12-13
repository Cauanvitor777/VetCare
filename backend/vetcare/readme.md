VETCARE - SISTEMA DE GESTÃO VETERINÁRIA

DESCRIÇÃO

O VetCare é um sistema web desenvolvido para auxiliar
na organização de uma clínica veterinária.

O sistema permite cadastrar animais, registrar serviços
realizados e consultar o histórico de atendimentos.

TECNOLOGIAS

Front-end:
- HTML
- CSS
- JavaScript

Back-end:
- Java 21
- Spring Boot
- Spring Data JPA
- API REST

Banco de dados:
- H2 Database

COMO EXECUTAR

1. Instale o Java JDK 21.
2. Instale o Maven.
3. Abra a pasta backend no terminal.
4. Execute o comando:

   mvn spring-boot:run

5. Aguarde a inicialização da aplicação.
6. Abra o arquivo frontend/index.html no navegador.

A API estará disponível em:

http://localhost:8080

BANCO DE DADOS

Console H2:

http://localhost:8080/h2-console

JDBC URL:
jdbc:h2:file:./data/vetcaredb

Usuário:
sa

Senha:
(deixar vazio)

FUNCIONALIDADES

- Cadastro de animais.
- Listagem de animais.
- Edição e exclusão de animais.
- Registro de serviços veterinários.
- Histórico de serviços por animal.
- Painel com quantidade de animais e serviços.