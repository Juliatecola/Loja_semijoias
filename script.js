// Seletores
const form = document.getElementById("form");
const lista = document.getElementById("lista-produtos");
const filtros = document.getElementById("filtros");

// Carregar produtos do localStorage
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let categoriaAtual = "Todos"; // filtro ativo

// Salvar produtos
function salvar() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Criar item na tela
function criarItem(produto, index) {
  const li = document.createElement("li");

  // Div principal com foto e texto
  const div1 = document.createElement("div");
  div1.style.display = "flex";
  div1.style.alignItems = "center";

  if (produto.foto) {
    const img = document.createElement("img");
    img.src = produto.foto;
    img.alt = "Foto do produto";
    div1.appendChild(img);
  }

  const span = document.createElement("span");
  span.textContent = produto.nome + " - " + produto.categoria + " (Qtd: " + produto.quantidade + ")";
  div1.appendChild(span);

  // Div dos botões
  const div2 = document.createElement("div");
  const btnDiminuir = document.createElement("button");
  btnDiminuir.textContent = "-";
  const btnRemover = document.createElement("button");
  btnRemover.textContent = "Remover";

  div2.appendChild(btnDiminuir);
  div2.appendChild(btnRemover);

  li.appendChild(div1);
  li.appendChild(div2);

  // Diminuir quantidade
  btnDiminuir.addEventListener("click", () => {
    produto.quantidade--;
    if (produto.quantidade <= 0) {
      produtos.splice(index, 1);
      li.remove();
    } else {
      span.textContent = produto.nome + " - " + produto.categoria + " (Qtd: " + produto.quantidade + ")";
    }
    salvar();
    criarFiltros(); // atualizar filtros caso categoria acabe
  });

  // Remover produto
  btnRemover.addEventListener("click", () => {
    produtos.splice(index, 1);
    li.remove();
    salvar();
    criarFiltros();
  });

  // Mostrar item de acordo com filtro
  if (categoriaAtual === "Todos" || produto.categoria === categoriaAtual) {
    lista.appendChild(li);
  }
}

// Mostrar produtos salvos
function mostrarProdutos() {
  lista.innerHTML = "";
  produtos.forEach((p, i) => criarItem(p, i));
}

// Criar filtros
function criarFiltros() {
  filtros.innerHTML = "";

  const categorias = ["Todos"];
  produtos.forEach(p => {
    if (categorias.indexOf(p.categoria) === -1) {
      categorias.push(p.categoria);
    }
  });

  categorias.forEach(cat => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      categoriaAtual = cat;
      mostrarProdutos();
    });
    filtros.appendChild(btn);
  });
}

// Adicionar novo produto
form.addEventListener("submit", e => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const categoria = document.getElementById("categoria").value.trim();
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const fotoInput = document.getElementById("foto");

  if (!nome || !categoria || quantidade <= 0) {
    alert("Preencha todos os campos obrigatórios!");
    return;
  }

  const adicionarProduto = (fotoBase64) => {
    const novo = { nome, categoria, quantidade, foto: fotoBase64 };
    produtos.push(novo);
    salvar();
    mostrarProdutos();
    criarFiltros();
    form.reset();
  };

  if (fotoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = e => adicionarProduto(e.target.result);
    reader.readAsDataURL(fotoInput.files[0]);
  } else {
    adicionarProduto(null);
  }
});

// Inicialização
criarFiltros();
mostrarProdutos();