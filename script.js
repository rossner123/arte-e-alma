const btn = document.getElementById("menu-button");
const nav = document.getElementById("nav");
const icon = btn.getElementsByTagName("i")[0];

btn.addEventListener("click", () => {
  nav.classList.toggle("open");

  if (nav.classList.contains("open")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
});

async function carregarQuadros() {
  const url =
    "https://sheets.googleapis.com/v4/spreadsheets/1535iZhq-nwK1Jdcbn8Ex5uBfXqrJKxvtykic3SX78uU/values/Página1!A1:Z1000?key=AIzaSyAzlQWAcgvvhIHr6jLlNfbAc2OVgmB9IKI";

  const response = await fetch(url);
  const data = await response.json();

  const values = data.values;
  const cabecalhos = values[0];
  const linhas = values.slice(1);

  const quadros = linhas.map((linha) => {
    let obj = {};
    cabecalhos.forEach((coluna, i) => {
      obj[coluna] = linha[i];
    });
    return obj;
  });

  const container = document.getElementById("cards-container");
  if (!container) return;

  const isHome = document.querySelector(".galeria-completa") !== null;
  const LIMITE_HOME = 3;

  let contador = 0;

  quadros.forEach((quadro) => {
    if (quadro.disponivel === "FALSE") return;

    if (isHome && contador >= LIMITE_HOME) return;

    const card = criarCard(quadro);
    container.appendChild(card);

    contador++
  });
}

function criarCard(quadro) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${formatarImagem(quadro.imagem_url)}" alt="${quadro.nome}">
    <h3>${quadro.nome}</h3>
    <p>${quadro.descricao}</p>
    <p style="margin-top: 0.5rem; font-weight: 600;">
      R$ ${quadro.preco}
    </p>
  `;

  return card;
}

carregarQuadros();

function formatarImagem(url) {
  if(url.includes("drive.google.com")) {
    const id = url.split("/d/")[1].split("/")[0];
    return `https://lh3.googleusercontent.com/d/${id}`;
  }

  return url;
}
