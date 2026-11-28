const campoAbertura = document.getElementById("abertura");
const campoContado = document.getElementById("contado");
const campoEsperado = document.getElementById("esperado");
const situacao = document.getElementById("situacao");
const formFechamento = document.getElementById("form-fechamento");
const mensagem = document.getElementById("msg-caixa");
const corpoProdutos = document.getElementById("produtos-vendidos");
const corpoFechamentos = document.getElementById("fechamentos");

let resumo = null;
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

function escrever(id, texto) {
  document.getElementById(id).textContent = texto;
}

/* ---------- cálculo do dia ---------- */

function calcularResumo() {
  const vendas = listarVendas().filter(function (v) { return eHoje(v.data); });

  const r = {
    qtdVendas: vendas.length,
    total: 0,
    dinheiro: 0,
    pix: 0,
    cartao: 0,
    fiado: 0,
    recebidoFiado: 0,
    recebidoFiadoDinheiro: 0,
    unidadesEntradas: 0,
    compras: 0,
    comprasDinheiro: 0,
    produtos: []
  };

  const porProduto = {};

  vendas.forEach(function (v) {
    r.total += v.totalCentavos;

    if (v.pagamento === "Dinheiro") r.dinheiro += v.totalCentavos;
    else if (v.pagamento === "Pix") r.pix += v.totalCentavos;
    else if (v.pagamento === "Cartão") r.cartao += v.totalCentavos;
    else if (v.pagamento === "Fiado") r.fiado += v.totalCentavos;

    v.itens.forEach(function (item) {
      const chave = item.produtoId || item.nome;
      if (!porProduto[chave]) {
        porProduto[chave] = { nome: item.nome, qtd: 0, totalCentavos: 0 };
      }
      porProduto[chave].qtd += item.qtd;
      porProduto[chave].totalCentavos += item.qtd * item.precoCentavos;
    });
  });

  r.produtos = Object.keys(porProduto)
    .map(function (chave) { return porProduto[chave]; })
    .sort(function (a, b) {
      return b.qtd - a.qtd || a.nome.localeCompare(b.nome, "pt-BR");
    });

  // Pagamentos de contas de fiado recebidos hoje
  listarMovimentos()
    .filter(function (m) { return m.tipo === "pagamento" && eHoje(m.data); })
    .forEach(function (m) {
      r.recebidoFiado += m.valorCentavos;
      if (m.forma === "Dinheiro") r.recebidoFiadoDinheiro += m.valorCentavos;
    });

  // Entradas de estoque de hoje: unidades e quanto foi pago pela mercadoria
  listarEntradas()
    .filter(function (e) { return eHoje(e.data); })
    .forEach(function (e) {
      const custo = e.custoTotalCentavos || 0;
      r.unidadesEntradas += e.qtd;
      r.compras += custo;
      if (e.pagamento === "Dinheiro do caixa") r.comprasDinheiro += custo;
    });

  return r;
}

// Campo vazio vale 0. Valor inválido devolve null.
function centavosDoCampo(campo) {
  const texto = campo.value.trim();
  if (texto === "") return 0;
  return textoParaCentavos(texto);
}

function calcularEsperado() {
  const abertura = centavosDoCampo(campoAbertura);
  return (abertura === null ? 0 : abertura) + resumo.dinheiro + resumo.recebidoFiadoDinheiro - resumo.comprasDinheiro;
}

/* ---------- tela ---------- */

function desenharResumo() {
  resumo = calcularResumo();

  escrever("qtd-vendas", String(resumo.qtdVendas));
  escrever("total-vendido", formatarMoeda(resumo.total));
  escrever("total-dinheiro", formatarMoeda(resumo.dinheiro));
  escrever("total-pix", formatarMoeda(resumo.pix));
  escrever("total-cartao", formatarMoeda(resumo.cartao));
  escrever("total-fiado", formatarMoeda(resumo.fiado));
  escrever("recebido-fiado", formatarMoeda(resumo.recebidoFiado));
  escrever("qtd-entradas", String(resumo.unidadesEntradas));
  escrever("compras-mercadoria", formatarMoeda(resumo.compras));

  corpoProdutos.replaceChildren();
  if (resumo.produtos.length === 0) {
    corpoProdutos.append(criarLinhaVazia("Nenhuma venda registrada hoje.", 3));
  }
  resumo.produtos.forEach(function (p) {
    const tr = document.createElement("tr");
    tr.append(
      criarCelula(p.nome),
      criarCelula(String(p.qtd)),
      criarCelula(formatarMoeda(p.totalCentavos))
    );
    corpoProdutos.append(tr);
  });

  atualizarEsperado();
}

function atualizarEsperado() {
  campoEsperado.textContent = formatarMoeda(calcularEsperado());
  atualizarSituacao();
}

function atualizarSituacao() {
  const texto = campoContado.value.trim();
  const contado = texto === "" ? null : textoParaCentavos(texto);

  if (contado === null) {
    situacao.textContent = "";
    return;
  }

  const diferenca = contado - calcularEsperado();
  if (diferenca === 0) {
    situacao.textContent = "Caixa conferido: o dinheiro contado é igual ao esperado.";
  } else if (diferenca > 0) {
    situacao.textContent = "Sobram " + formatarMoeda(diferenca) + " na gaveta.";
  } else {
    situacao.textContent = "Faltam " + formatarMoeda(-diferenca) + " na gaveta.";
  }
}

function desenharFechamentos() {
  const fechamentos = listarFechamentos().sort(function (a, b) {
    return new Date(b.data) - new Date(a.data);
  });

  corpoFechamentos.replaceChildren();

  if (fechamentos.length === 0) {
    corpoFechamentos.append(criarLinhaVazia("Nenhum fechamento registrado ainda.", 6));
    return;
  }

  fechamentos.forEach(function (f) {
    const sinal = f.diferencaCentavos > 0 ? "+" : "";
    const tr = document.createElement("tr");
    tr.append(
      criarCelula(formatarData(f.data)),
      criarCelula(String(f.vendas)),
      criarCelula(formatarMoeda(f.totalCentavos)),
      criarCelula(formatarMoeda(f.esperadoCentavos)),
      criarCelula(formatarMoeda(f.contadoCentavos)),
      criarCelula(sinal + formatarMoeda(f.diferencaCentavos))
    );
    corpoFechamentos.append(tr);
  });
}

/* ---------- troco inicial do dia (lembrado ao recarregar) ---------- */

function restaurarAbertura() {
  const salvo = lerDados(CHAVE_ABERTURA);
  if (salvo && salvo.dia === chaveDoDia()) {
    campoAbertura.value = salvo.texto;
  }
}

campoAbertura.addEventListener("input", function () {
  salvarDados(CHAVE_ABERTURA, { dia: chaveDoDia(), texto: campoAbertura.value });
  atualizarEsperado();
});

campoContado.addEventListener("input", atualizarSituacao);

/* ---------- fechar o caixa ---------- */

formFechamento.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const abertura = centavosDoCampo(campoAbertura);
  if (abertura === null) {
    mostrarMensagem(mensagem, "Digite o troco inicial como 50,00 (ou deixe em branco).", "erro");
    return;
  }

  const contado = campoContado.value.trim() === "" ? null : textoParaCentavos(campoContado.value.trim());
  if (contado === null) {
    mostrarMensagem(mensagem, "Digite o dinheiro contado na gaveta, como 150,00.", "erro");
    return;
  }

  desenharResumo(); // garante que os números estão atualizados
  const esperado = calcularEsperado();
  const diferenca = contado - esperado;
  const hoje = chaveDoDia();

  let fechamentos = listarFechamentos();
  const existente = fechamentos.find(function (f) { return f.dia === hoje; });
  if (existente) {
    const substituir = window.confirm(
      "O caixa de hoje já foi fechado às " + formatarHora(existente.data) + ". Deseja substituir esse fechamento?"
    );
    if (!substituir) return;
  }

  fechamentos = fechamentos.filter(function (f) { return f.dia !== hoje; });
  fechamentos.push({
    id: gerarId(),
    dia: hoje,
    data: new Date().toISOString(),
    vendas: resumo.qtdVendas,
    totalCentavos: resumo.total,
    dinheiroCentavos: resumo.dinheiro,
    pixCentavos: resumo.pix,
    cartaoCentavos: resumo.cartao,
    fiadoCentavos: resumo.fiado,
    recebidoFiadoCentavos: resumo.recebidoFiado,
    comprasCentavos: resumo.compras,
    comprasDinheiroCentavos: resumo.comprasDinheiro,
    aberturaCentavos: abertura,
    esperadoCentavos: esperado,
    contadoCentavos: contado,
    diferencaCentavos: diferenca
  });
  salvarFechamentos(fechamentos);
  desenharFechamentos();

  let texto = "Caixa fechado. ";
  let tipo = "sucesso";
  if (diferenca === 0) {
    texto += "O dinheiro contado confere com o esperado.";
  } else if (diferenca > 0) {
    texto += "Sobraram " + formatarMoeda(diferenca) + " na gaveta.";
    tipo = "aviso";
  } else {
    texto += "Faltaram " + formatarMoeda(-diferenca) + " na gaveta.";
    tipo = "aviso";
  }

  mostrarMensagem(mensagem, texto, tipo);
  mensagem.scrollIntoView({ behavior: "smooth", block: "nearest" });

  clearTimeout(temporizador);
  temporizador = setTimeout(function () {
    mostrarMensagem(mensagem, "", "");
  }, 8000);
});

/* ---------- início ---------- */

restaurarAbertura();
desenharResumo();
desenharFechamentos();

// Ao voltar para esta aba (depois de uma venda em outra), atualiza os números
window.addEventListener("focus", desenharResumo);