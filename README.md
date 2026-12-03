# Sistema Mercadinho Igor

> Projeto da Disciplina de Desenvolvimento de Software para Web 2026.2
> Universidade Federal do Ceará, Campus de Quixadá
> **Etapa 02:** Implementação, validação e entrega da solução Web

Aplicação Web para o controle de produtos, estoque, vendas, clientes de fiado e caixa diário do **Mercadinho Igor**, substituindo o caderno usado hoje. Feita com HTML, CSS e JavaScript puro, sem backend e sem dependências externas.

## Equipe

| Nome | Matrícula | Curso | GitHub |
|------|-----------|-------|--------|
| Igor José Bastos Mota Filho | 557179 | Engenharia de Computação | @IgorF-prog |
| João Pinheiro Cavalcante | 606422 | Engenharia de Software | @joaopinheiroc |
| Vitória das Graças Silva | 557364 | Engenharia de Computação | @vickSil |
| Davyd Pinheiro Jacinto | 553156 | Engenharia de Computação | @Davyd01322 |

**Professor(a):** Nator Júnior Carvalho da Costa

**Repositório:** https://github.com/joaopinheiroc/mercadinho-igor

---

## Sumário

1. [Público beneficiado](#1-público-beneficiado)
2. [Interação realizada](#2-interação-realizada)
3. [Problema identificado](#3-problema-identificado)
4. [Objetivos e escopo](#4-objetivos-e-escopo)
5. [Requisitos](#5-requisitos)
6. [Proposta de solução](#6-proposta-de-solução)
7. [Como os dados são guardados](#7-como-os-dados-são-guardados)
8. [Como executar](#8-como-executar)
9. [Roteiro de testes](#9-roteiro-de-testes)
10. [Estrutura do repositório](#10-estrutura-do-repositório)
11. [Organização do trabalho](#11-organização-do-trabalho)
12. [Limitações e próximos passos](#12-limitações-e-próximos-passos)

---

## 1. Público beneficiado

- **Nome do estabelecimento:** Mercadinho Igor
- **Tipo:** Pequeno empreendedor
- **Localização:** Tauá-CE
- **Responsável:** Igor Mota
- **Atuação na comunidade:** vende diversos tipos de produtos, atendendo principalmente aos vizinhos e familiares

## 2. Interação realizada

### 2.1 Escuta inicial

- **Data:** 26/10/2026
- **Formato:** presencial
- **Participantes:** Igor Filho

**Necessidades relatadas:**
- Algo para acompanhar melhor o controle da movimentação dos produtos
- Algo para fazer o caixa diário de forma mais rápida e precisa
- Uma identidade visual para o empreendimento

### 2.2 Apresentação da proposta e retorno (Etapa 01)

- **Data:** 29/10/2026
- **O que foi apresentado:** esboços das telas e o protótipo em HTML e CSS, com a lista de funcionalidades (login, produtos, estoque, vendas, clientes, conta do cliente e caixa diário)
- **Retorno recebido:** o Igor aprovou a organização das telas e achou o fluxo simples de usar.

### 2.3 Validação da aplicação funcional (Etapa 02)

- **Data:** 02/12/2026
- **Formato:** remoto
- **O que foi demonstrado:** o fluxo completo da aplicação: login, cadastro de produto, entrada de estoque com valor pago, cadastro de cliente de fiado, venda em dinheiro e venda no fiado, consulta da conta do cliente com registro de pagamento e fechamento do caixa diário
- **Retorno recebido:** Recebemos elogios por ser um sistema fácil de usar
- **Sugestões e melhorias identificadas:** Adicionar ao caixa os pagamentos feitos nas entradas de mercadorias
- **Ajustes realizados depois do retorno:** Adicionamos o que foi pedido pelo Igor

## 3. Problema identificado

- **Situação atual:** o controle é feito em um caderno.
- **Público afetado:** donos e funcionários.
- **Dificuldades:** perda de anotações e de pedidos, dificuldade de saber o estoque real, contas de fiado difíceis de acompanhar, fechamento do caixa demorado e sujeito a erro de conta.
- **Contribuição esperada da solução:** tornar o trabalho mais fácil e organizado, com estoque atualizado a cada venda, contas de fiado com histórico e caixa diário calculado automaticamente.

## 4. Objetivos e escopo

### 4.1 Objetivo geral

Elevar a qualidade do trabalho de um pequeno empreendedor, fazendo com que ele cresça usando a tecnologia.

### 4.2 Objetivos específicos

- Substituir o caderno por um sistema simples, usado no celular ou no computador.
- Manter o estoque sempre atualizado, com aviso quando um produto está acabando.
- Registrar as vendas e acompanhar as contas dos clientes que compram no fiado.
- Calcular o caixa do dia e permitir conferir o dinheiro da gaveta.

### 4.3 Funcionalidades implementadas

**Acesso**
- [x] Login do administrador, com proteção de todas as páginas internas e botão **Sair**

**Produtos**
- [x] Cadastro de produtos (nome, categoria, preço de venda e estoque mínimo), sempre começando com estoque 0
- [x] Edição de produtos, inclusive correção da quantidade em estoque em caso de erro
- [x] Lista de produtos com busca por nome em tempo real e etiqueta **Estoque baixo**

**Estoque**
- [x] Entrada de estoque com quantidade, **valor pago** pela mercadoria e **forma de pagamento**
- [x] Histórico das entradas do dia e visão do estoque atual

**Vendas**
- [x] Registro de venda com carrinho (adicionar e remover itens), total e forma de pagamento (dinheiro, Pix, cartão ou fiado)
- [x] Baixa automática do estoque e bloqueio de venda acima do estoque disponível
- [x] Venda no fiado ligada a um cliente cadastrado, com aviso quando o limite é ultrapassado
- [x] Lista das vendas do dia

**Clientes (somente quem compra no fiado)**
- [x] Cadastro com validação de telefone e CPF, e limite de fiado
- [x] Edição e lista com busca por nome, saldo devedor e situação (Em dia, Devendo ou Acima do limite)
- [x] Conta do cliente com limite disponível, resumo do mês e histórico detalhado de compras (produtos, quantidades e preços) e pagamentos, com o saldo antes e depois de cada lançamento
- [x] Registro de pagamentos da conta

**Caixa diário**
- [x] Resumo do dia: vendas, total por forma de pagamento, fiado, fiado recebido, mercadorias compradas e unidades que entraram no estoque
- [x] Produtos vendidos no dia
- [x] Fechamento do caixa, comparando o dinheiro esperado com o contado (sobra ou falta) e histórico dos fechamentos

### 4.4 Decisões de projeto tomadas na Etapa 02

- **Só clientes de fiado são cadastrados.** Quem paga na hora não precisa de cadastro, e a venda em dinheiro, Pix ou cartão não pede cliente.
- **O limite de fiado é uma referência, não um bloqueio.** Se o saldo passar do limite, o sistema avisa (antes e depois da venda), mas permite vender.
- **Toda entrada de estoque registra quanto foi pago e como.** Só o pagamento em **Dinheiro do caixa** diminui o dinheiro esperado na gaveta.
- **O dinheiro esperado no caixa** é: troco inicial + vendas em dinheiro + fiado recebido em dinheiro − mercadorias pagas com dinheiro do caixa.
- **A quantidade em estoque pode ser corrigida na edição do produto**, para consertar erros de contagem. Esse ajuste não conta como entrada.

## 5. Requisitos

### 5.1 Requisitos funcionais

| ID | Descrição |
|----|-----------|
| RF01 | O administrador deve poder entrar no sistema com usuário e senha, e as páginas internas só abrem com o login feito |
| RF02 | O sistema deve permitir cadastrar produtos (nome, categoria, preço de venda e estoque mínimo), todos iniciando com estoque 0 |
| RF03 | O sistema deve permitir editar os dados de um produto, inclusive corrigir a quantidade em estoque em caso de erro |
| RF04 | O sistema deve listar os produtos com preço, quantidade em estoque e estoque mínimo, com busca por nome e destaque para estoque baixo |
| RF05 | O sistema deve registrar a entrada de produtos no estoque (produto, quantidade, valor pago e forma de pagamento), aumentando a quantidade e guardando o histórico |
| RF06 | O sistema deve registrar vendas com itens, quantidades, total e forma de pagamento (dinheiro, Pix, cartão ou fiado). A venda no fiado exige a escolha de um cliente |
| RF07 | O sistema deve dar baixa automática no estoque a cada venda registrada e impedir a venda de quantidade maior que o estoque |
| RF08 | O sistema deve permitir cadastrar os clientes que compram no fiado (nome, telefone, endereço ou bairro, CPF opcional e limite de fiado) |
| RF09 | O sistema deve permitir editar os dados de um cliente |
| RF10 | O sistema deve listar os clientes, com busca por nome, saldo devedor e situação |
| RF11 | O sistema deve permitir escolher um cliente e consultar sua conta, com saldo devedor, limite disponível e histórico detalhado de compras (produtos, quantidades e preços) e pagamentos |
| RF12 | O sistema deve registrar pagamentos da conta do cliente e atualizar o saldo devedor |
| RF13 | O sistema deve exibir o resumo do dia: número de vendas, total por forma de pagamento (dinheiro, Pix, cartão e fiado), fiado recebido, produtos vendidos, mercadorias compradas e entradas de estoque |
| RF14 | O sistema deve permitir o fechamento do caixa, comparando o dinheiro esperado (troco inicial, mais vendas e fiado recebido em dinheiro, menos mercadorias pagas com dinheiro do caixa) com o dinheiro contado, e guardar o histórico dos fechamentos |
| RF15 | O sistema deve avisar quando o saldo devedor de um cliente ultrapassar o limite de fiado, sem impedir a venda |

### 5.2 Requisitos não funcionais

| ID | Descrição |
|----|-----------|
| RNF01 | Interface responsiva (celular, tablet e computador) |
| RNF02 | HTML semântico e cuidados básicos de acessibilidade (contraste, rótulos nos campos, mensagens anunciadas por leitores de tela, foco visível na navegação por teclado, situação nunca indicada só por cor) |
| RNF03 | Identidade visual coerente com o estabelecimento, com uma única folha de estilo e paleta definida em variáveis CSS |
| RNF04 | Interface simples para quem não é da área de tecnologia, com poucos cliques por tarefa e textos claros |
| RNF05 | Arquivos e pastas organizados, com nomes claros |
| RNF06 | Funcionamento nos navegadores atuais, sem necessidade de instalação |
| RNF07 | Páginas leves, sem dependências externas |
| RNF08 | Código versionado no GitHub |
| RNF09 | Acesso à área administrativa protegido por login e coleta mínima de dados pessoais dos clientes (CPF opcional). Como não há servidor, a validação do login é feita no navegador (ver limitações) |
| RNF10 | Cálculo preciso de valores em dinheiro e saldos, guardando todos os valores em centavos (números inteiros) |

## 6. Proposta de solução

### 6.1 Estrutura de páginas

| Módulo | Página | Script | Finalidade |
|--------|--------|--------|-----------|
| Início | `menu.html` | `js/login.js` | Login |
| Painel | `admin/admin.html` | | Página principal, com acesso a todas as telas e botão Sair |
| Produtos | `produtos/cadastrar_produto.html` | `js/produtos/cadastrar_produto.js` | Cadastrar produtos |
| Produtos | `produtos/editar_produto.html` | `js/produtos/editar_produto.js` | Editar produtos |
| Produtos | `produtos/listar_produtos.html` | `js/produtos/listar_produtos.js` | Listar e buscar produtos |
| Clientes | `clientes/cadastrar_cliente.html` | `js/clientes/cadastrar_cliente.js` | Cadastrar clientes de fiado |
| Clientes | `clientes/editar_cliente.html` | `js/clientes/editar_cliente.js` | Editar clientes |
| Clientes | `clientes/listar_clientes.html` | `js/clientes/listar_clientes.js` | Listar e buscar clientes |
| Clientes | `clientes/contas_clientes.html` | `js/clientes/contas_clientes.js` | Conta do cliente e pagamentos |
| Operações | `operacoes/registrar_venda.html` | `js/operacoes/registrar_venda.js` | Registrar venda |
| Operações | `operacoes/entrada_estoque.html` | `js/operacoes/entrada_estoque.js` | Registrar entrada de estoque |
| Operações | `operacoes/caixa_diario.html` | `js/operacoes/caixa_diario.js` | Resumo do dia e fechamento do caixa |

Arquivos compartilhados: `js/dados.js` (leitura e gravação dos dados, validações e formatação de valores) e `js/auth.js` (login e proteção das páginas).

### 6.2 Fluxo de navegação

```mermaid
flowchart LR
    A[Login<br>menu.html] --> B[Painel do administrador<br>admin.html]

    B --> P[Produtos]
    B --> C[Clientes]
    B --> O[Operações]

    P --> P1[Cadastrar produto]
    P --> P2[Listar produtos]
    P2 --> P3[Editar produto]

    C --> C1[Cadastrar cliente]
    C --> C2[Listar clientes]
    C --> C3[Contas dos clientes]
    C2 --> C4[Editar cliente]
    C2 --> C3
    C3 --> C4

    O --> O1[Registrar venda]
    O --> O2[Entrada de estoque]
    O --> O3[Caixa diário]
```

### 6.3 Esboços (wireframes)

<table>
  <tr>
    <td align="center">
      <img src="docs/esbocos/01-login.png" alt="Esboço da tela de login" width="350"><br>
      <sub><b>Login</b></sub>
    </td>
    <td align="center">
      <img src="docs/esbocos/02-painel-admin.png" alt="Esboço do painel do administrador" width="350"><br>
      <sub><b>Painel do administrador</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/esbocos/03-listar-produtos.png" alt="Esboço da lista de produtos" width="350"><br>
      <sub><b>Lista de produtos</b></sub>
    </td>
    <td align="center">
      <img src="docs/esbocos/04-registrar-venda.png" alt="Esboço da tela de venda" width="350"><br>
      <sub><b>Registro de venda</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/esbocos/05-caixa-diario.png" alt="Esboço do caixa diário" width="350"><br>
      <sub><b>Caixa diário</b></sub>
    </td>
  </tr>
</table>

### 6.4 Identidade visual

- **Cores:** azul (`blue`) no topo das páginas e nos botões, azul escuro (`darkblue`) em títulos e no efeito ao passar o mouse, fundo cinza claro (#F5F5F5), cartões brancos e texto em cinza escuro (#222222). Vermelho e verde indicam a situação da conta do cliente e o estoque baixo, e amarelo indica avisos, sempre acompanhados de texto. As cores são definidas em variáveis CSS, o que permite trocar a paleta em um só lugar.
- **Tipografia:** Arial, com fonte sem serifa genérica como alternativa. É uma fonte do próprio sistema, que não precisa ser baixada da internet, então as páginas ficam leves e legíveis.
- **Logotipo/imagens:** logo do Mercadinho Igor (`logo.jpeg`), fornecida pelo proprietário, com uso autorizado para este projeto. Não foram usadas outras imagens.

### 6.5 Regras de negócio

- **Dinheiro em centavos.** Todos os valores são guardados como números inteiros (R$ 4,50 vira `450`) e só viram texto na hora de exibir.
- **Estoque.** Todo produto novo começa com 0. A quantidade aumenta pelas entradas de estoque e diminui pelas vendas. Não é possível vender mais do que o estoque disponível, somando o que já está no carrinho.
- **Preço da venda.** O preço é copiado para a venda no momento em que o item é adicionado. Mudar o preço do produto depois não altera as vendas já feitas.
- **Fiado.** A venda no fiado exige um cliente e cria uma compra na conta dele. O **saldo devedor** é a soma das compras no fiado menos os pagamentos. O limite disponível é o limite menos o saldo.
- **Limite.** Passar do limite gera aviso (antes e depois de finalizar a venda), mas não bloqueia.
- **Pagamento de conta.** Não pode ser maior que o saldo devedor.
- **Caixa.** O esperado na gaveta é: troco inicial + vendas em dinheiro + fiado recebido em dinheiro − mercadorias pagas com dinheiro do caixa. A diferença para o valor contado é mostrada como sobra ou falta.
- **Fechamento.** Há um fechamento por dia. Se o caixa for fechado de novo no mesmo dia, o sistema pergunta se deseja substituir o anterior.

## 7. Como os dados são guardados

Não há servidor nem banco de dados. Os dados ficam no próprio navegador, em `localStorage`:

| Chave | O que guarda |
|-------|--------------|
| `mercadinho_produtos` | Produtos, com preço, estoque e estoque mínimo |
| `mercadinho_clientes` | Clientes de fiado e limites |
| `mercadinho_vendas` | Vendas, com itens e forma de pagamento |
| `mercadinho_movimentos` | Compras no fiado e pagamentos de cada conta |
| `mercadinho_entradas` | Entradas de estoque, com valor pago e forma de pagamento |
| `mercadinho_fechamentos` | Fechamentos de caixa |
| `mercadinho_abertura` | Troco inicial do dia (lembrado ao recarregar a página) |

A sessão do login fica em `sessionStorage` (`mercadinho_logado`) e acaba ao fechar a aba.

## 8. Como executar

1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/joaopinheiroc/mercadinho-igor.git
   ```
2. Abra a pasta `projeto_mercadinho` com um servidor local. As duas opções mais simples:
   - **VS Code + Live Server:** clique com o botão direito em `menu.html` e escolha **Open with Live Server**.
   - **Python:** na pasta `projeto_mercadinho`, rode `python3 -m http.server 5500` e abra `http://localhost:5500/menu.html`.

   Também é possível abrir `menu.html` direto no navegador, mas alguns navegadores tratam cada arquivo local como uma origem separada e não compartilham os dados entre as páginas. Por isso o servidor local é o recomendado.
3. Entre com as credenciais de demonstração:
   - **Usuário:** `admin`
   - **Senha:** `1234`
4. Para apagar todos os dados de teste: abra o DevTools (F12) e vá em **Application → Local Storage** (Chrome e Edge) ou **Storage → Local Storage** (Firefox). Selecione o endereço do site e limpe, ou rode `localStorage.clear()` na aba **Console**.

Os dados pertencem ao navegador e ao endereço usado (por exemplo, `localhost:5500`). Outro navegador, outro computador ou outra porta começam vazios.

### Roteiro rápido de uso

1. **Produtos → Cadastrar:** cadastre "Arroz 1kg" (R$ 4,50, estoque mínimo 5).
2. **Operações → Entrada de estoque:** registre 10 unidades, informando o valor pago e a forma de pagamento.
3. **Clientes → Cadastrar:** cadastre um cliente de fiado, com limite.
4. **Operações → Registrar venda:** venda no dinheiro e outra no fiado para o cliente.
5. **Clientes → Contas:** veja a compra no histórico e registre um pagamento.
6. **Operações → Caixa diário:** confira o resumo, informe o dinheiro contado e feche o caixa.

## 9. Roteiro de testes

Testes manuais feitos em um navegador atual. Marque com `[x]` o que foi conferido.

**Acesso**
- [ ] Entrar com `admin` e `1234` abre o painel; senha errada mostra mensagem de erro
- [ ] Abrir uma página interna pela URL, sem login, volta para a tela de login
- [ ] O botão **Sair** encerra a sessão

**Produtos e estoque**
- [ ] Cadastrar produto com nome repetido ou preço inválido é recusado
- [ ] Produto novo aparece na lista com quantidade 0 e a etiqueta **Estoque baixo**
- [ ] A busca por nome filtra enquanto se digita
- [ ] Editar o preço e corrigir a quantidade são salvos
- [ ] A entrada de estoque aumenta a quantidade, aparece em **Entradas de hoje** e recusa quantidade 0 ou decimal

**Vendas**
- [ ] Adicionar o mesmo produto duas vezes soma a quantidade
- [ ] Adicionar mais que o estoque é recusado
- [ ] Finalizar a venda dá baixa no estoque e aparece em **Vendas de hoje**
- [ ] O campo **Cliente** só aparece na forma de pagamento **Fiado**
- [ ] Venda no fiado ultrapassando o limite mostra o aviso e ainda pode ser finalizada

**Clientes e contas**
- [ ] Telefone sem DDD e CPF inválido são recusados; cliente repetido é recusado
- [ ] A lista mostra saldo devedor e situação (Em dia, Devendo ou Acima do limite)
- [ ] A conta mostra a compra no fiado, com itens, saldo antes e saldo depois
- [ ] Pagamento maior que o saldo é recusado; pagamento válido atualiza o saldo

**Caixa**
- [ ] O resumo do dia confere com as vendas, os pagamentos e as entradas feitos
- [ ] O dinheiro esperado considera o troco inicial, as vendas em dinheiro, o fiado recebido em dinheiro e as compras pagas com dinheiro do caixa
- [ ] O fechamento mostra sobra ou falta e entra em **Fechamentos anteriores**

**Responsividade e acessibilidade**
- [ ] As telas funcionam em tela de celular (largura de 360 px)
- [ ] É possível navegar pelos formulários usando apenas o teclado (Tab e Enter)

## 10. Estrutura do repositório

```
/
├── README.md
├── .gitignore
├── docs/
│   └── esbocos/
│       ├── 01-login.png
│       ├── 02-painel-admin.png
│       ├── 03-listar-produtos.png
│       ├── 04-registrar-venda.png
│       └── 05-caixa-diario.png
└── projeto_mercadinho/
    ├── menu.html
    ├── sistema.css
    ├── logo.jpeg
    ├── admin/
    │   └── admin.html
    ├── produtos/
    │   ├── cadastrar_produto.html
    │   ├── editar_produto.html
    │   └── listar_produtos.html
    ├── clientes/
    │   ├── cadastrar_cliente.html
    │   ├── contas_clientes.html
    │   ├── editar_cliente.html
    │   └── listar_clientes.html
    ├── operacoes/
    │   ├── caixa_diario.html
    │   ├── entrada_estoque.html
    │   └── registrar_venda.html
    └── js/
        ├── auth.js
        ├── dados.js
        ├── login.js
        ├── produtos/
        │   ├── cadastrar_produto.js
        │   ├── editar_produto.js
        │   └── listar_produtos.js
        ├── clientes/
        │   ├── cadastrar_cliente.js
        │   ├── contas_clientes.js
        │   ├── editar_cliente.js
        │   └── listar_clientes.js
        └── operacoes/
            ├── caixa_diario.js
            ├── entrada_estoque.js
            └── registrar_venda.js
```

## 11. Organização do trabalho

### Etapa 01

| Integrante | Responsabilidades |
|------------|-------------------|
| Igor José Bastos Mota Filho | Páginas de produtos e clientes, esboços e diagrama de navegação |
| João Pinheiro Cavalcante | Página de login, painel do administrador e CSS base (`sistema.css`) |
| Vitória das Graças Silva | Escuta com o beneficiado (Mercadinho Igor), logo e identidade visual, README |
| Davyd Pinheiro Jacinto | Página de caixa diário, esboços e diagrama de navegação |

### Etapa 02

| Módulo | Responsável |
|--------|-------------|
| Camada de dados (`dados.js`) e login | João Pinheiro Cavalcante |
| Produtos (cadastro, edição e lista) | Davyd Pinheiro Jacinto |
| Entrada de estoque | Davyd Pinheiro Jacinto |
| Clientes e conta do cliente | Igor José Bastos Mota Filho |
| Registro de venda | Vitória das Graças Silva |
| Caixa diário | Vitória das Graças Silva |
| Documentação e validação com o beneficiado | Igor José Bastos Mota Filho |
| Testes | João Pinheiro Cavalcante |

## 12. Limitações e próximos passos

**Limitações desta versão**
- Os dados ficam só no navegador usado. Não há backup nem sincronização entre aparelhos, e limpar os dados do navegador apaga tudo.
- O login é validado no próprio navegador, e a senha pode ser lida no código. Serve para a demonstração, mas não é segurança de verdade.
- Há um único usuário administrador.
- O carrinho da venda não é guardado: se a página for recarregada no meio de uma venda, os itens são perdidos.
- Não há exclusão de produtos nem de clientes.
- Não há controle de compra de mercadoria a prazo com fornecedores.
- O fechamento do caixa usa a data do relógio do computador.

**Próximos passos**
- Backend e banco de dados, com login seguro e dados compartilhados entre aparelhos.
- Mais de um usuário (por exemplo, funcionários com permissões diferentes).
- Controle de contas a pagar a fornecedores.
- Relatórios por período e lucro por produto.
- Publicação com GitHub Pages para acesso online.
