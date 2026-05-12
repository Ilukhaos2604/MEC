/* I. Crie uma função chamada isNumeroValido(valor). Ela deve receber uma
variável e retornar true se for um número válido (e maior ou igual a zero) ou
false caso contrário. A lógica de como checar isso é com você!
II. Crie uma função chamada isTextoValido(texto). Ela deve verificar se o
texto existe e não é apenas um monte de espaços em branco. Deve retornar
true ou false.
III. Exporte as duas funções no final do arquivo. */

function isNumeroValido(valor) {
    if (typeof valor === 'number' && valor >= 0) {
        return true;
    }
    return false;
}

function isTextoValido(texto) {
    if (typeof texto === 'string' && texto.trim() !== '') {
        return true;
    }
    return false;
}

module.exports = {
    isNumeroValido,
    isTextoValido
};

