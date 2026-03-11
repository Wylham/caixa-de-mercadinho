# Caixa de Mercadinho

Projeto simples em Node.js que simula o caixa de um mercadinho no terminal. O usuario informa os precos dos produtos, o sistema soma os valores, conta a quantidade de itens e mostra o total final com desconto ao encerrar a compra.

## Objetivo

Este projeto foi feito para praticar conceitos basicos de JavaScript, como:

- leitura de dados pelo terminal;
- uso de funcoes;
- validacao de entrada;
- acumulacao de valores;
- estruturas condicionais.

## Funcionalidades

- Recebe os precos dos produtos pelo terminal.
- Soma os valores informados durante a compra.
- Conta quantos produtos foram adicionados.
- Impede a entrada de numeros negativos.
- Encerra a compra quando o usuario digita `0`.
- Exibe total, quantidade de produtos, desconto e valor final.

## Regras implementadas atualmente

- Valores menores que `0` sao considerados invalidos.
- Valores maiores que `0` sao adicionados a compra.
- O valor `0` finaliza o atendimento.
- Compras de ate `R$ 50,00` nao recebem desconto.
- Compras acima de `R$ 50,00` recebem `5%` de desconto.

## Requisitos

- Node.js instalado na maquina.

## Como executar

No terminal, dentro da pasta do projeto, execute:

```bash
node index.js
```

## Exemplo de uso

```text
Bem vindo ao JPavani Supermercado!

Digite o preco do produto (para fechar a compra digite 0): 10
Valor adicionado! voce pode digitar outro numero.

Digite o preco do produto (para fechar a compra digite 0): 20
Valor adicionado! voce pode digitar outro numero.

Digite o preco do produto (para fechar a compra digite 0): 0
Compra finalizada com sucesso! seus produtos e o desconto serao mostrados abaixo:

Total da compra: 30
Quantidade de produtos: 2
O valor do desconto e: 0
Valor total final com desconto: 30
```

## Estrutura do projeto

```text
caixa-de-mercadinho/
|-- index.js
|-- README.md
```

## Melhorias futuras

- Ajustar a regra de desconto para novas faixas de valor, se necessario.
- Organizar melhor a separacao entre regras de negocio e interacao com o terminal.
- Adicionar testes automatizados.
- Criar um `package.json` para facilitar a manutencao do projeto.
