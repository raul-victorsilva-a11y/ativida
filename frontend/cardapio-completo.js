const URL_API = "http://localhost:3000";

const cardapio = document.querySelector("#cardapio");

async function carregarCardapio() {
  try {
    const resposta = await fetch(`${URL_API}/cardapio`);

    if (!resposta.ok) {
      throw new Error("Erro ao carregar o cardápio.");
    }

    const itens = await resposta.json();

    cardapio.innerHTML = "";

    itens.forEach((item) => {

      const card = document.createElement("div");

      card.className = "card";

      card.innerHTML = `
        <img src="${item.imagem}" alt="${item.nome}">

        <h2>${item.nome}</h2>

        <p>Categoria: ${item.categoria}</p>

        <strong>
          R$ ${item.preco.toFixed(2).replace(".", ",")}
        </strong>
      `;

      cardapio.appendChild(card);
    });

  } catch (erro) {

    console.error(erro);

    cardapio.innerHTML = `
      <p>
        Não foi possível carregar o cardápio.
        Verifique se o servidor está funcionando.
      </p>
    `;
  }
}

carregarCardapio();