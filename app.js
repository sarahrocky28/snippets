let valorCompra = {
    produto: "Carrinho de brinquedo",
    preco: 50.75,
    desconto: 0.1,
    total: "",
};
valorCompra.total = valorCompra.preco - valorCompra.preco * valorCompra.desconto;

console.log(valorCompra.total.toLocaleString("pt-BR",{ style:"currency", currency: "BRL"}));



let moeda = 154.75

console.log(moeda.toLocaleString("pt-BR",{ style: "currency", currency: "BRL"}));

console.log(moeda.toLocaleString("pt-BR",{ style:"currency", currency: "BRL"}));
