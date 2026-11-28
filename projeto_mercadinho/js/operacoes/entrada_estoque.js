const form = document.getElementById("form-entrada");
const selectProduto = document.getElementById("produto");
const campoQuantidade = document.getElementById("quantidade");
const campoCusto = document.getElementById("custo");
const selectPagamento = document.getElementById("pagamento");
const mensagem = document.getElementById("msg-entrada");
const corpoEntradas = document.getElementById("entradas-hoje");
const corpoEstoque = document.getElementById("estoque-atual");

let temporizador;

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarLinhaVazia(texto, colunas) {
  const tr = document.createElement("tr");
  const td = criarCelula(texto);
  td.colSpan = colunas;
  tr.append(td);
  return tr;
}

function produtosEmOrdem() {
  return listarProdutos().sort(function (a, b) {
    return a.nome.localeCompare(b.nome, "pt-BR");
  });
}

/* ---------- seletor de produto ---------- */

function preencherProdutos() {
  selectProduto.replaceChildren(new Option("Selecione o produto", ""));
  produtosEmOrdem().forEach(function (p) {
    selectProduto.add(new Option(p.nome + " (estoque: " + p.estoque + ")", p.id));
  });
}

/* ---------- tabelas ---------- */

function desenharEntradasHoje() {
  const entradas = listarEntradas()
    .filter(function (e) { return eHoje(e.data); })
    .sort(function (a, b) { return new Date(b.data) - new Date(a.data); });

  corpoEntradas.replaceChildren();

  if (entradas.length === 0) {
    corpoEntradas.append(criarLinhaVazia("Nenhuma entrada registrada hoje.", 5));
    return;
  }

  entradas.forEach(function (e) {
    const tr = document.createElement("tr");
    const temCusto = typeof e.custoTotalCentavos === "number";
    tr.append(
      criarCelula(formatarHora(e.data)),
      criarCelula(e.nome),
      criarCelula(String(e.qtd)),
      criarCelula(temCusto ? formatarMoeda(e.custoTotalCentavos) : "-"),
      criarCelula(e.pagamento || "-")
    );
    corpoEntradas.append(tr);
  });
}

function desenharEstoqueAtual() {
  const produtos = produtosEmOrdem();

  corpoEstoque.replaceChildren();

  if (produtos.length === 0) {
    corpoEstoque.append(criarLinhaVazia("Nenhum produto cadastrado ainda.", 3));
    return;
  }

  produtos.forEach(function (p) {
    const tr = document.createElement("tr");
    tr.append(
      criarCelula(p.nome),
      criarCelula(formatarMoeda(p.precoCentavos))
    );

    const tdEstoque = criarCelula(String(p.estoque));
    if (p.minimo > 0 && p.estoque <= p.minimo) {
      const aviso = document.createElement("span");
      aviso.className = "tag tag-devendo";
      aviso.textContent = "Estoque baixo";
      tdEstoque.append(" ", aviso);
    }
    tr.append(tdEstoque);

    corpoEstoque.append(tr);
  });
}

/* ---------- registrar entrada ---------- */

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const produtos = listarProdutos();
  const produto = produtos.find(function (p) { return p.id === selectProduto.value; });
  const qtd = Number(campoQuantidade.value);
  const custo = textoParaCentavos(campoCusto.value.trim());

  if (!produto) {
    mostrarMensagem(mensagem, "Escolha um produto.", "erro");
    return;
  }
  if (!Number.isInteger(qtd) || qtd < 1) {
    mostrarMensagem(mensagem, "A quantidade deve ser um número inteiro, 1 ou mais.", "erro");
    return;
  }
  if (custo === null) {
    mostrarMensagem(mensagem, "Digite o valor pago, como 40,00 (ou 0,00 se não houve custo).", "erro");
    return;
  }

  const forma = selectPagamento.value;

  const estoqueAntes = produto.estoque;
  produto.estoque += qtd;
  salvarProdutos(produtos);

  const entradas = listarEntradas();
  entradas.push({
    id: gerarId(),
    data: new Date().toISOString(),
    produtoId: produto.id,
    nome: produto.nome,
    qtd: qtd,
    custoTotalCentavos: custo,
    pagamento: forma,
    estoqueAntes: estoqueAntes,
    estoqueDepois: produto.estoque
  });
  salvarEntradas(entradas);

  form.reset();
  preencherProdutos();
  desenharEntradasHoje();
  desenharEstoqueAtual();

  const unidades = qtd === 1 ? "1 unidade" : qtd + " unidades";
  mostrarMensagem(
    mensagem,
    "Entrada registrada: " + unidades + " de " + produto.nome + ", pagas " + formatarMoeda(custo) +
      " (" + forma + "). Estoque atual: " + produto.estoque + ".",
    "sucesso"
  );
  mensagem.scrollIntoView({ behavior: "smooth", block: "nearest" });

  clearTimeout(temporizador);
  temporizador = setTimeout(function () {
    mostrarMensagem(mensagem, "", "");
  }, 5000);

  selectProduto.focus();
});

/* ---------- início ---------- */

preencherProdutos();
desenharEntradasHoje();
desenharEstoqueAtual();