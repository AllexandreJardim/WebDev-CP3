# CP3 - Uso de Inteligência Artificial

## IAs consultadas

1. ChatGPT
2. Gemini
3. Microsoft Copilot

## Prompt utilizado

Crie uma aplicação web utilizando HTML, CSS e JavaScript puro.

Tema: Lista de Compras.

A aplicação deve possuir uma tela de login inicialmente visível e uma tela de CRUD inicialmente oculta.

Credenciais de login:

* Usuário: aluno
* Senha: fiap2025

Requisitos do login:

* Validar campos vazios.
* Exibir mensagem de erro na tela caso o login esteja incorreto.
* Após login correto, ocultar a tela de login e exibir a tela principal.

Requisitos do CRUD:

* Utilizar um array de strings para armazenar os dados.
* Não utilizar objetos dentro do array.
* Iniciar a aplicação com pelo menos 3 itens cadastrados na lista de compras.
* Permitir adicionar um item ao final da lista.
* Permitir adicionar um item ao início da lista.
* Exibir todos os itens dinamicamente na tela.
* Permitir editar qualquer item individualmente.
* Permitir remover qualquer item individualmente utilizando sua posição (índice) na lista.
* Atualizar a tela automaticamente sempre que a lista for modificada.

Validações obrigatórias:

* Não permitir adicionar itens com o campo vazio.
* Exibir mensagens de erro na tela.
* Ao editar um item, se o usuário cancelar ou informar um valor vazio, manter o valor original.
* A remoção deve ocorrer pelo índice da posição do item.

Restrições:

* Utilizar apenas HTML, CSS e JavaScript puro.
* Não utilizar bibliotecas ou frameworks.
* Organizar toda a lógica em funções nomeadas.
* Separar a solução em três arquivos: index.html, style.css e script.js.


## Análise das respostas

### ChatGPT

Problemas encontrados:

* Menor modularização.
* Uso mais frequente de innerHTML.

### Gemini

Problemas encontrados:

* Nenhum problema relevante.

### Microsoft Copilot

Problemas encontrados:

* Menor organização em comparação ao Gemini.

## IA escolhida

Gemini

## Justificativa

A solução do Gemini foi escolhida por apresentar melhor organização das funções, maior separação de responsabilidades e atender todos os requisitos solicitados na atividade.
