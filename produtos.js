/* I. Crie um array vazio e privado chamado catalogo.
II. Crie a função cadastrarProduto(id, nome, preco). Ela deve pegar
esses 3 parâmetros, montar um objeto e guardar no seu catálogo.
III. Crie a função listarProdutos(). Ela deve varrer o catálogo e imprimir na
tela os itens disponíveis. (Sinta-se livre para formatar a saída como achar
mais bonito).
IV. Crie a função buscarProdutoPorId(id). A sua missão aqui é encontrar no
catálogo o produto que tenha esse exato ID e retorná-lo.
V. Exporte as três funções no final do arquivo. */

const { isNumeroValido, isTextoValido } = require('./validacoes');

const catalogo = [];

function cadastrarProduto(id, nome, preco) {
    if (!isNumeroValido(id) || !isTextoValido(nome) || !isNumeroValido(preco)) {
        console.log('Dados inválidos. Certifique-se de que o ID e o preço são números válidos e que o nome é um texto válido.');
        return;
    }

    const produto = { id, nome, preco };
    catalogo.push(produto);
    console.log(`Produto ${nome} cadastrado com sucesso!`);
}

function listarProdutos() {
    if (catalogo.length === 0) {
        console.log('Nenhum produto cadastrado.');
        return;
    }

    console.log('Produtos disponíveis:');
    catalogo.forEach(produto => {
        console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: R$${produto.preco.toFixed(2)}`);
    });
}

function buscarProdutoPorId(id) {
    if (!isNumeroValido(id)) {
        console.log('ID inválido. Certifique-se de que é um número válido.');
        return null;
    }

    const produto = catalogo.find(p => p.id === id);
    if (produto) {
        return produto;
    } else {
        console.log(`Produto com ID ${id} não encontrado.`);
        return null;
    }
}

module.exports = {
    cadastrarProduto,
    listarProdutos,
    buscarProdutoPorId
};

