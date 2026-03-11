const readline = require("readline");

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let totalCompra = 0;
let quantidadeProdutos = 0;

function validarPreco(valor) {
    return valor > 0;
}

function somarTotal(totalAtual, valorProduto) {
    return totalAtual + valorProduto;
}

function calcularDesconto(valor) {
    if (valor <= 50) {
        return 0;
    } else if (valor > 50) {
        return valor * 5 / 100;
    } else if (valor > 100) {
        return valor * 10 / 100;
    }
}

function perguntarPreco() {

    leitor.question("Digite o preço do produto (para fechar a compra digite 0): ", (valor) => {
        const preco = Number(valor)
        if (preco < 0) {
            console.log("Número inválido! digite novamente.")
            return perguntarPreco();
        } else if (validarPreco(preco)) {
            console.log("Valor adicionado! você pode digitar outro número.\n")
            quantidadeProdutos++;
            totalCompra = somarTotal(totalCompra, preco);
            return perguntarPreco();
        } else if (preco === 0) {

            precoComDesconto = totalCompra - calcularDesconto(parseInt(totalCompra));
            console.log("Compra finalizada com sucesso! seus produtos e o desconto serão mostrados abaixo:\n")
            console.log("Total da compra: ", totalCompra);
            console.log("Quantidade de produtos: ", quantidadeProdutos);
            console.log("O valor do desconto é: ", calcularDesconto(totalCompra));
            console.log("Valor total final com desconto: ", precoComDesconto);
        }

        leitor.close();
    });
}

console.log("Bem vindo ao JPavani Supermercado!\n")
perguntarPreco();