let produtos = [];

// Carregar os dados do JSON
fetch("produtos.json")
  .then(response => response.json())
  .then(data => {
    produtos = data;
    console.log("Produtos carregados:", produtos);
  })
  .catch(error => console.error("Erro ao carregar JSON:", error));

function mostrarProduto(id) {
  const produto = produtos.find(p => p.id === id);
  if (produto) {
    document.getElementById("imagem").innerHTML = produto.imagem;
    document.getElementById("nome").innerHTML = `<h2>${produto.nome}</h2>`;
    document.getElementById("descricao").innerHTML = `<p>${produto.descricao}</p>`;
    document.getElementById("preco").innerHTML = `<strong>${produto.preco}</strong>`;
  }
}