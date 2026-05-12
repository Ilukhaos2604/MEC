/* I. Crie um array vazio chamado meuCarrinho.
II. Crie a função adicionarItem(produto, quantidade,
descontoPercentual). A lógica matemática é com você: calcule o valor do
desconto em cima do preço do produto, multiplique pela quantidade e guarde
um objeto com o subtotal no meuCarrinho.
III. Crie a função exibirResumo(). Ela deve somar os subtotais de todos os
itens do carrinho e imprimir o valor final que o cliente deve pagar.
IV. Exporte as duas funções no final do arquivo. */
// exibir o resumo com o item, seu valor individual, a quantidade, o desconto aplicado e o subtotal do item, além do valor total a pagar no final.

const meuCarrinho = [];

function adicionarItem(produto, quantidade, descontoPercentual) {
    const desconto = produto.preco * (descontoPercentual / 100);
    const precoComDesconto = produto.preco - desconto;
    const subtotal = precoComDesconto * quantidade;

    const item = {
        nome: produto.nome,
        precoUnitario: produto.preco,
        quantidade,
        descontoPercentual,
        subtotal
    };

    meuCarrinho.push(item);
    console.log(`Item ${produto.nome} adicionado ao carrinho!`);
}

function exibirResumo() {
    if (meuCarrinho.length === 0) {
        console.log('O carrinho está vazio.');
        return;
    }

    let valorTotal = 0;
    console.log('Resumo da Compra:');
    meuCarrinho.forEach(item => {
        console.log(`Produto: ${item.nome}, \n Preço Unitário: R$${item.precoUnitario.toFixed(2)}, \n Quantidade: ${item.quantidade}, \n Desconto: ${item.descontoPercentual}%, \n Subtotal: R$${item.subtotal.toFixed(2)}`);
        valorTotal += item.subtotal;
    });
    console.log(`Valor Total a Pagar: R$${valorTotal.toFixed(2)}`);
}

module.exports = {
    adicionarItem,
    exibirResumo
};

